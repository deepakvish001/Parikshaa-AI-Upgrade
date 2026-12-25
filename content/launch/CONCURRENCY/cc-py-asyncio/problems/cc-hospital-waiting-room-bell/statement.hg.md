Ek hospital mein har patient do mein se ek cheez ka wait karta hai: doctor uska naam pukare, ya uske ward ki ghanti baje jo batati hai ki doctor ja raha hai. Koi ghadi nahi hai: ghanti hi time limit hai.

**`async def wait_turn(called, bell)` likho.** Dono `asyncio.Event` objects hain. Tab tak wait karo jab tak **kam se kam ek** set na ho. Patient pukara gaya ho to `True` (dekha gaya) return karo, warna `False` (ghar bheja). Dono ek hi pal mein set hon to patient dekha jaata hai. Function ke return ke baad kisi bhi event par kuch wait karta nahi rehna chahiye.

Program har patient ke liye ek wait shuru karta hai, phir `m` pal chalata hai. Ek pal mein kai naam pukare aur ghantiyan saath baj sakti hain. Har pal ke baad wo print karta hai ki kaun gaya. Phir wo bhoole hue waiters aur abhi bhi wait karte patients ginta hai, saari ghantiyan bajata hai aur sabko jaane deta hai.
