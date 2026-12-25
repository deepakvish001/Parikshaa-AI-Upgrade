Ek farm sabziyan crates mein bechta hai. Crate ka ek `name` aur wazan `kg` hota hai. Kharidaar crate ko **sealed view** se dekh sakta hai, jo wo sab dikhata hai jo crate dikhata hai par use badal nahi sakta.

**`class Crate`, `class Heavy` aur `function seal(crate)` likho.**

- `new Crate(name, kg)`. Wazan private field `#kg` mein rehta hai; `crate.kg` use padhta hai. `crate.add(x)` `x` jodta hai (wazan kabhi `0` se neeche nahi jaata) aur naya wazan return karta hai.
- Jahan JavaScript ko **number** chahiye, crate apna wazan deta hai. Jahan **string** chahiye (template literal), wo apna name deta hai. `+` ke saath wo string `name:kg` deta hai.
- `Object.prototype.toString.call(crate)` deta hai `[object Crate]`.
- `x instanceof Heavy` tabhi `true` hai jab `x` kam se kam `100` wazan wala crate (ya uska view) ho.
- `seal(x)` crate ya view leta hai aur view return karta hai. Upar ka sab kuch view par bhi chalta hai, aur wo crate ko hamesha **abhi** jaisa dikhata hai. `view.add(x)` kuch nahi badalta aur string `"SEALED"` return karta hai. View par koi bhi property likhna `TypeError` throw karta hai.
