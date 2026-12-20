const CACHE = 'calculadora-v6';
const ROOT = new URL('./', self.location.href).href;
const FILES = ['index.html','manifest.json','icon.png','icon-192.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install', e=>e.waitUntil((async()=>{const c=await caches.open(CACHE); await c.addAll(FILES.map(x=>new Request(x,{cache:'reload'}))); await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith('calculadora-')&&k!==CACHE) await caches.delete(k); await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return; if(e.request.mode==='navigate'){e.respondWith((async()=>{try{const r=await fetch(e.request); if(r.ok){const c=await caches.open(CACHE);await c.put(FILES[0],r.clone());return r;}}catch(err){} return (await caches.match(FILES[0]))||Response.error();})());}else if(FILES.includes(e.request.url)){e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok){const c=await caches.open(CACHE);await c.put(e.request,r.clone());return r;}}catch(err){}return (await caches.match(e.request))||Response.error();})());}});
