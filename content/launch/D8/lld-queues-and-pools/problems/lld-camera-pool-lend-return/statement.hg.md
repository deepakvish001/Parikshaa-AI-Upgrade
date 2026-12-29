**`CameraPool` class likho**, jo photo club ke camera udhaar deti hai, wapas leti hai, aur koi camera khaali na ho to logon ko wait karati hai.

- `CameraPool(cameras, cond)`: `cameras` alag alag naamon ki list hai, sab free, aur program baad mein apni list badal sakta hai. `cond` ek `threading.Condition` ki tarah kaam karta hai; lock bhi wahi hai aur sone ki jagah bhi sirf wahi.
- `lend(person)` us camera ka naam deta hai jo sabse lambe waqt se free hai; shuru mein ye list ka kram hai. Koi camera free na ho to sota hai. Ek person ke paas kai camera ho sakte hain.
- `give_back(person, camera)` agar abhi ye camera isi person ke paas hai to `True` deta hai aur camera free karta hai. Warna (kabhi diya nahi, pehle hi wapas, kisi aur ke paas, anjaan naam) `False` deta hai aur kuch nahi badalta.
- `lent(person)` `with pool.lent(person) as camera:` ke liye hai. Camera block ke liye milta hai aur block khatam hone par wapas aata hai, **block exception de tab bhi**. Exception caller tak jaani chahiye.
- `free()` free cameras ki nayi list deta hai, jo agla milega wo pehle. Program is list ko badal sakta hai.

Class ke aas paas ka program likha hua hai aur har call alag thread mein karta hai. Ek waqt mein ek hi thread chalta hai: jinhe tum jagate ho unhe baari ek ek karke milti hai, jis kram mein wo soye the, aur agli call se pehle. Tumhara code kisi aur tarah wait kare to program `STUCK` print karta hai. Jo call apni taraf se exception de uska `error` print hota hai.
