**Ek class `Clicks` likho jo dukaanon ke ads ke clicks live screen ke liye gine, aur billing office ko bataye ki kis ginti ka paisa lena hai.**

Ek recipe app dukaanon ke ads dikhata hai. Clicks tumhare paas der se, dobara, ya aise phones se aate hain jo baad me nakli nikalte hain. Saare samay poore seconds me hain. Minute `m` me `60 × m` se `60 × m + 59` tak ke seconds hain, aur click us minute ka hota hai jisme wo **kiya gaya** tha.

Program ek `Clicks(wait, keep)` banata hai aur ye methods call karta hai. `now` kabhi peeche nahi jaata.

- `click(now, id, phone, ad, at)`: `at` par kiya gaya click `now` par pahunchta hai. Use gino to `True` lautao, warna `False`. Use mat gino agar is `id` ka click pehle gina ja chuka hai, agar wo bahut purana hai (`now - at > keep`), ya agar wo nakli hai. Repeat me wahi `id`, `phone`, `ad` aur `at` hote hain jo pehle me the.
- `fraud(phone, start, end)`: is phone ke `start ≤ at ≤ end` wale saare clicks nakli hain, **jo gine ja chuke hain wo bhi aur jo abhi aane hain wo bhi**. Nakli click kisi ginti me nahi hota. Ek phone ke spans ek doosre par chadh sakte hain. Kuch mat lautao.
- `live(ad, minute)`: screen ke liye ginti, jaisi is pal hai.
- `close(now)`: billing office ki lines lautao, `(minute, ad, count)` ki list, pehle minute aur phir ad ke naam ke kram me. Minute tab ready hai jab `now ≥ 60 × (minute + 1) + wait`. Ready minute aur ad ke liye line tabhi bhejo jab abhi ki ginti unke liye pichhli baar bheji ginti se alag ho; kabhi bheji hi nahi, to wo 0 maani jaati hai. Yaani badli hui ginti baad me phir jaati hai, poori, antar nahi, aur wo 0 bhi ho sakti hai.
- `bill(ad, first, last)`: minute `first` se `last` tak, dono shaamil, office jitne clicks ka paisa leta hai: unke liye **pichhli baar bheji** gintiyon ka jod.
