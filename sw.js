const C='akiduki-v21';const A=["./", "index.html", "circuit-20261230.html", "img/circuit/8a2011-z.jpg", "img/circuit/fuse-3661.jpg", "img/circuit/fh-k20h.jpg", "img/circuit/lbr-tldr24.jpg", "img/circuit/wfr-3.jpg", "img/circuit/ad-5503.jpg", "img/circuit/cp-2015.jpg", "img/circuit/mb-102.jpg", "img/circuit/mj-074n.jpg", "img/circuit/sd-82.jpg", "img/circuit/tc4066bp.jpg", "img/circuit/tl074cn.jpg", "img/circuit/ts-10.jpg", "img/circuit/ub-thn01.jpg", "manifest.json", "icon.svg", "img/100028.jpg", "img/100029.jpg", "img/100035.jpg", "img/100167.jpg", "img/100253.jpg", "img/100311.jpg", "img/100922.jpg", "img/100941.jpg", "img/100975.jpg", "img/101318.jpg", "img/101324.jpg", "img/103230.jpg", "img/103256.jpg", "img/104211.jpg", "img/104352.jpg", "img/104354.jpg", "img/105327.jpg", "img/106060.jpg", "img/106066.jpg", "img/106541.jpg", "img/106757.jpg", "img/106790.jpg", "img/107791.jpg", "img/108118.jpg", "img/108150.jpg", "img/108535.jpg", "img/108546.jpg", "img/108550.jpg", "img/108560.jpg", "img/108563.jpg", "img/108567.jpg", "img/108568.jpg", "img/108985.jpg", "img/109630.jpg", "img/109723.jpg", "img/109790.jpg", "img/112059.jpg", "img/112240.jpg", "img/112337.jpg", "img/112612.jpg", "img/113582.jpg", "img/114051.jpg", "img/114055.jpg", "img/114548.jpg", "img/114862.jpg", "img/114943.jpg", "img/116024.jpg", "img/116062.jpg", "img/116449.jpg", "img/116524.jpg", "img/116529.jpg", "img/116533.jpg", "img/116535.jpg", "img/116658.jpg", "img/116987.jpg", "img/117089.jpg", "img/117098.jpg", "img/117244.jpg", "img/117877.jpg", "img/117883.jpg", "img/117885.jpg", "img/117897.jpg", "img/118292.jpg", "img/125100.jpg", "img/125101.jpg", "img/125102.jpg", "img/125103.jpg", "img/125104.jpg", "img/125151.jpg", "img/125221.jpg", "img/125222.jpg", "img/125223.jpg", "img/125331.jpg", "img/125471.jpg", "img/125473.jpg", "img/129553.jpg", "img/130088.jpg", "img/131195.jpg", "img/aluminum-angle.jpg", "img/aluminum-frame.jpg", "img/as3340.jpg", "img/battery-aa.jpg", "img/bearing.jpg", "img/black-straw.jpg", "img/breadboard.jpg", "img/cable-ties.jpg", "img/desolder-braid.jpg", "img/electrical-tape.jpg", "img/flux.jpg", "img/heat-shrink.jpg", "img/knob-screw.jpg", "img/lever-connector.jpg", "img/lm13700.jpg", "img/m3-screws.jpg", "img/mdf.jpg", "img/multi-core-cable.jpg", "img/needle-nose-pliers.jpg", "img/nipper.jpg", "img/practice-kit.jpg", "img/precision-screwdriver.jpg", "img/resistor-assort.jpg", "img/safety-glasses.jpg", "img/silicone-mat.jpg", "img/solder-stand.jpg", "img/solder-tip.jpg", "img/solder-wire.jpg", "img/soldering-iron.jpg", "img/speaker-jack.jpg", "img/storage-case.jpg", "img/tester.jpg", "img/tip-cleaner.jpg", "img/tl074.jpg", "img/trimmer.jpg", "img/tweezers.jpg", "img/wire-stripper.jpg", "img/zip-bags.jpg"];self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  const isHTML=req.mode==='navigate'||req.destination==='document'||url.pathname.endsWith('/')||url.pathname.endsWith('.html');
  if(isHTML){
    e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{
      const copy=res.clone();
      caches.open(C).then(c=>c.put(req,copy));
      return res;
    }).catch(()=>caches.match(req).then(r=>r||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{
    if(res&&res.ok&&url.origin===self.location.origin){
      const copy=res.clone();
      caches.open(C).then(c=>c.put(req,copy));
    }
    return res;
  })));
});
