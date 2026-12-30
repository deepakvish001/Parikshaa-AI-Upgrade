**Ek class `Orders` likho jo dinner orders ka status aur refund un events se bataye jo der se, dobara ya ulte kram me aa sakte hain.**

Kitchen aur rider har step par button dabate hain. Network na ho to phone use baad me bhejta hai, shayad kai baar.

Program ek `Orders(wait, limit)` banata hai. Samay poore seconds me hain.

`event(now, id, order, kind, at)`: ek event `now` par aata hai, jo kabhi peeche nahi jaata. `at` button dabne ka samay hai; ye `now` ke baad ka kabhi nahi hota. `id` is ek button dabne ka number hai, saare orders me alag. `kind` inme se ek shabd hai:

`placed`, `accepted`, `cooked`, `picked`, `delivered`, `cancelled`

`status(order)` tuple `(status, refund, refused)` lautata hai.

**Order ki kahani.** Uske saare liye gaye events ko `at` se sort karo; `at` barabar ho to upar ki list me `kind` ki jagah se, phir chhote `id` se. Unhe isi kram me ek-ek karke dekho. Event **gina** jaata hai agar uska step abhi ke status se ho sakta hai; warna wo refuse hota hai aur kuch nahi badalta.

- `placed` sirf shuru me, jab status `none` hai.
- `accepted` sirf `placed` se, `cooked` sirf `accepted` se, `picked` sirf `cooked` se, `delivered` sirf `picked` se.
- `cancelled` jab status `placed`, `accepted` ya `cooked` ho.

Isliye der se aaye event se refuse hua event gina ja sakta hai, ya gina hua (order khatam karne wala bhi) refuse.

**`event` kya lautata hai**, isi kram me jaancho:

1. `"repeat"` agar ye `id` pehle aa chuka hai, chahe tab kuch bhi lautaya ho.
2. `"closed"` agar is event se pehle status `delivered` ya `cancelled` hai, aur order ko abhi khatam karne wale event ke `at` se `now` tak `wait` ya zyada seconds hue hain. Event nahi liya jaata.
3. Warna `"taken"`. Event kahani me aata hai, chahe refuse ho.

**`status` kya lautata hai:**

- `status`: aakhri gine gaye event ka kind, ya `none`.
- `refund`: `full` agar status `cancelled` hai; `cold` agar wo `delivered` hai aur gine gaye `cooked` aur `delivered` ke `at` ke beech `limit` se zyada seconds hain; warna `no`.
- `refused`: abhi refuse hue ids ki list, kahani ke kram me.

**Java, C++ aur JavaScript me.**

- Java aur C++: method `status` ek `Status` lautata hai jisme `status`, `refund` aur `refused` hain; `refused` numbers ki list hai.
- JavaScript: `status` object `{ status, refund, refused }` lautata hai.
