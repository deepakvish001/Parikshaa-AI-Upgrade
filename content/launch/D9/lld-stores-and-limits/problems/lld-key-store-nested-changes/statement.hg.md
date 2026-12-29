**`Store` class likho**, memory mein rehne wala key-value store jiski keys expire ho sakti hain aur jiske changes wapas liye ja sakte hain.

`Clock` interface diya hua hai. Uska ek hi method, `now()`, poore seconds mein time deta hai. Program clock ko haath se aage badhata hai aur wahi clock kai stores ko de sakta hai; iske alawa stores kuch share nahi karte.

`Store(clock)` khaali shuru hota hai. Keys aur values text hain.

- `set(key, value)` value rakhta hai. Ab key kabhi expire nahi hoti, chahe pehle uski deadline rahi ho.
- `setFor(key, value, seconds)` value ko deadline ke saath rakhta hai: `now() + seconds`. **Deadline aate hi key wahan nahi hai.**
- `get(key)` value deta hai, ya khaali text jab key nahi hai.
- `remove(key)` key ko nikaalta hai. Key thi to `true`, warna `false` return karta hai.
- `keys()` jo keys hain unhe alphabetical order mein deta hai. List caller ki hai, wo use badal sakta hai.
- `begin()` transaction kholta hai. Ek pehle se khula ho to naya uske andar hota hai.
- `rollback()` sabse andar wale khule transaction ko band karta hai aur uske `begin()` ke baad ka har change wapas leta hai, uske andar commit hue transactions ke bhi.
- `commit()` sabse andar wale khule transaction ko band karta hai aur uske changes rakhta hai. Uske bahar doosra khula ho to changes ab uske hain.

`rollback` aur `commit` `true` return karte hain, ya `false` jab koi transaction khula nahi; tab kuch nahi hota.

Changes turant dikhte hain, transaction ke andar bhi. Rollback clock ko peeche nahi karta: wapas aayi key ke paas **purani value aur purani deadline** hoti hai, aur wo deadline nikal chuki ho to key wahan nahi hai.

Python mein method ka naam `set_for` hai.
