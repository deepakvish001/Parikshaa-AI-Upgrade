**Ek class `StockServer` likho, beej ki dukaan ka ek app server, jo stock ko do caches se padhta hai aur jo number dekh chuka hai usse purane par kabhi wapas nahi jaata.**

Beej ke stock ke har badlaav ko database me agla version milta hai: 1, 2, 3, …. Uska message har server ko jaata hai. Messages aur database ke jawab der se aur kisi bhi kram me aa sakte hain.

Program kai `StockServer(shared, life)` banata hai. Har ek ka apna **local** cache hai, jo tum likhte ho. Sab ek hi `shared` cache use karte hain: `get(seed)` `(packets, version)` ya `None` lautata hai, `put(seed, packets, version)` wahan ki cheez ko badal deta hai, `delete(seed)` use hata deta hai. `now` kabhi peeche nahi jaata.

**Dekha hua aur purana.** Har seed ke liye server wo sabse bada version yaad rakhta hai jo usne kisi message, database ke jawab ya shared cache me dekha hai. Usse chhote version ki copy is server ke liye **old** hai: use na lautana hai, na rakhna hai.

- `read(now, seed)` `(packets, version)` lautata hai:
  1. `t` par rakhi local copy, agar `now < t + life` aur wo old nahi hai; tab shared cache ko dekha nahi jaata;
  2. warna shared copy, agar wo hai aur old nahi hai. Use local cache me bhi rakho, aur uski age `now` se gino;
  3. warna `None`, aur old shared copy wahin rehti hai. Tab program database se poochta hai.
- `answer(now, seed, packets, version)` database ka jawab laata hai. Pehle shared copy dekho; uska version bhi dekha hua gina jaata hai. Jawab old hai to caches me kuch mat badlo. Warna use dono caches me rakho, aur local copy ki age `now` se gino.
- `message(now, seed, version)`: ye version ab dekha hua hai. Shared copy ko bhi dekho, aur wo old ho to use delete karo.

**Java, C++ aur JavaScript me.**

- Pair `(packets, version)` Java aur C++ me ek `Copy` hai (`new Copy(packets, version)`, `Copy{packets, version}`) aur JavaScript me object `{ packets, version }`.
- `None` ki jagah `read` aur `shared.get` Java aur JavaScript me `null` lautate hain, aur C++ me `nullopt` (type `optional<Copy>`).
- C++: `delete` language ka apna word hai, isliye `shared.delete(seed)` yahan `shared.remove(seed)` hai.
- C++: `Shared& shared` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
