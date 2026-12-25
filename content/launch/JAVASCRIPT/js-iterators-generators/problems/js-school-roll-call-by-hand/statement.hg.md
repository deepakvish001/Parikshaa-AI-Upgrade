School mein class teacher roll numbers bolta hai: `first`, `first + step`, `first + 2*step`, ... aur `last` se aage kabhi nahi jaata. List bahut lambi ho sakti hai, aur kai teacher ise ek saath padh sakte hain.

**Class `RollCall` likho**, `new RollCall(first, step, last)` ke saath, taaki uske objects **iterable** hon, aur `next()` khud likho (`function*` nahi).

- `roll[Symbol.iterator]()` ek naya iterator deta hai jo `first` se shuru hota hai. Iterators ek doosre ko disturb nahi karte.
- `it.next()` agle roll number ke liye `{ value, done: false }` return karta hai. Aakhri ke baad wo `{ value: undefined, done: true }` return karta hai, har baar jab phir call ho.
- Iterator khud bhi iterable hai: `it[Symbol.iterator]()` usi `it` ko return karta hai.

Driver slots `0`, `1`, `2` mein iterators rakhta hai aur ye commands chalata hai: `make s` (slot `s` mein naya iterator), `next s` (`next()` ek baar), `take k` (object par `for...of`, `k` numbers ke baad ruk jaata hai), `rest s k` (slot `s` ke iterator par `for...of`, `k` numbers ke baad ruk jaata hai).
