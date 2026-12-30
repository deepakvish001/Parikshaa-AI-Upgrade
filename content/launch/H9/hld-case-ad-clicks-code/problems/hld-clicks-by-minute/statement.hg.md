**Ek class `Clicks` likho jo dukaanon ke ads ke clicks live screen ke liye gine, aur billing office ko bataye ki kitne clicks ka paisa lena hai.**

Clicks der se ya dobara aa sakte hain, aur kuch aise phones se bhi jo baad me nakli nikalte hain. Saare samay poore seconds me hain. Minute `m` me `60 × m` se `60 × m + 59` tak ke seconds hain, aur click us minute ka hota hai jisme wo **kiya gaya** tha.

Program ek `Clicks(wait, keep)` banata hai aur ye methods call karta hai. `wait` batata hai ki minute khatam hone ke kitne seconds baad wo pehli baar bheja jaata hai; `keep` batata hai ki pahunchte waqt click kitna purana ho sakta hai. `now` kabhi peeche nahi jaata.

- `click(now, id, phone, ad, at)`: `at` par kiya gaya click `now` par pahunchta hai. Use gino to `True` lautao, warna `False`. Use mat gino agar is `id` ka click pehle gina ja chuka hai, agar wo bahut purana hai (`now - at > keep`), ya agar wo nakli hai. Repeat me wahi `id`, `phone`, `ad` aur `at` hote hain jo pehle me the.
- `fraud(phone, start, end)`: is phone ke `start ≤ at ≤ end` wale saare clicks nakli hain, **jo gine ja chuke hain wo bhi aur jo abhi aane hain wo bhi**. Nakli click kisi ginti me nahi hota. Ek phone ke spans overlap kar sakte hain. Kuch mat lautao.
- `live(ad, minute)`: screen ke liye ginti, jaisi is pal hai.
- `close(now)`: billing office ki lines lautao, `(minute, ad, count)` ki list, pehle minute aur phir ad ke naam ke kram me (seedha string order). Minute tab ready hai jab `now ≥ 60 × (minute + 1) + wait`. Ready minute aur ad ke liye line tabhi bhejo jab abhi ki ginti unke liye pichhli baar bheji ginti se alag ho; kabhi bheji hi nahi, to wo 0 maani jaati hai. Yaani late click ya fraud us minute ko bhi badal sakta hai jo bheja ja chuka hai: agla `close` uski poori nayi ginti bhejta hai, sirf farq nahi, aur wo 0 bhi ho sakti hai.
- `bill(ad, first, last)`: minute `first` se `last` tak, dono shaamil, office jitne clicks ka paisa leta hai. Har minute ke liye wo ginti lo jo uske liye **sabse aakhir me bheji** gayi, ya 0 agar kabhi bheji hi nahi, aur sab jodo.

**Java, C++ aur JavaScript me.**

- Java aur C++: `close` `Line` ki list lautata hai, har ek me `minute`, `ad` aur `count`.
- JavaScript: `close` ek array lautata hai, jiska har item object `{ minute, ad, count }` hai.
