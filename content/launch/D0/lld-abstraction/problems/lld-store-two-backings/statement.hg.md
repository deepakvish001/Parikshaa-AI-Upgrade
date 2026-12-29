**`MemoryStore` aur `FileStore` classes likho**, do stores jinhe unke jawabon se koi alag na pehchaan sake.

`Store` interface diya hua hai. Keys aur values shabd hain.

- `put(key, value)` value ko key ke neeche rakhta hai, purani ki jagah. Key nayi ho to true deta hai, pehle se ho to false.
- `get(key, fallback)` value deta hai, ya key na ho to `fallback`. Poochhne se key kabhi nahi judti.
- `remove(key)` key ko hata deta hai aur true deta hai. Key na ho to kuch nahi karta aur false deta hai.
- `keys()` keys ki nayi list deta hai, alphabetical kram mein. Caller use badal sakta hai, aur store ko pata nahi chalna chahiye.

Hatayi hui key ab nahi hai, aur baad ka `put` use phir nayi banata hai.

`MemoryStore()` khaali shuru hota hai aur sab kuch object mein rakhta hai. `FileStore(file)` sab kuch ek `LineFile` mein rakhta hai, wo bhi di hui hai: `append(line)` ant mein ek line jodta hai, `lines()` saari lines ki copy deta hai. Koi line kabhi badli ya nikaali nahi ja sakti. Isliye store likhta jaata hai ki kya hua:

- har `put`, jaani hui key ka bhi, ek line jodta hai: `put key value`
- har `remove` jo true deta hai, ek line jodta hai: `drop key`; aur kisi cheez se line nahi judti

**Jis file mein pehle se lines hain, uspar naya `FileStore`** theek wahi lekar shuru hota hai jo purane store ke paas ant mein tha. Wo lines padhta hai aur koi nahi jodta. Ek file par sirf sabse naya store istemal hota hai.

Tumhari classes ke aas paas ka program har command dono stores ko deta hai aur jawab milata hai.
