**`GroupDesk` class likho**, jo ek insaan ke liye kai seats book karti hai: saari ya ek bhi nahi, tab bhi jab bahut groups ek saath book karein.

Har `Seat` tumhe di hui hai aur uska apna lock hai: `lock()`, `try_lock()`, `unlock()`, ek `mutex` ki tarah. `holder()` insaan ka naam return karta hai, khaali seat ke liye `""`, aur `give(person)` use likhta hai. **`holder()` aur `give()` sirf wahi thread call kare jiske paas is seat ka lock hai.** `name()` hamesha chalta hai. `Cashier` bhi diya hua hai: `take(person, seats)` utni seats ka paisa leta hai aur batata hai ki hua ya nahi.

- `GroupDesk(seats, cashier)`: hall ki seats ke pointers, sabke naam alag.
- `book(person, wanted)`: `wanted` 1 ya zyada seat naamon ki list hai, kisi bhi kram mein; do baar aaya naam ek baar ginta hai. Ye return karta hai:
  - `"unknown"` jab koi naam hall mein na ho,
  - `"taken"` jab kisi seat ka holder ho,
  - `"unpaid"` jab cashier `false` return kare,
  - `"ok"` jab saari seats ab is insaan ki hon.

Cases isi kram mein dekhe jaate hain. Cashier se tabhi poocha jaata hai jab saari seats khaali hon, ek baar, alag alag seats ki ginti ke saath. Uske jawab tak ye seats kisi aur ko nahi milni chahiye. Jawab `"ok"` na ho to koi seat nahi badalti.

- `take` exception throw kar sakta hai. Tab `book` us exception ko bahar jaane deta hai, aur koi seat nahi badalti.
- `book` kisi bhi tarah khatam ho, uske baad is thread ke paas koi lock nahi rehta.
- Groups ek doosre ka intezaar kar sakte hain, par hamesha ke liye kabhi nahi. **Jin groups ki koi seat common nahi, wo cashier ke paas ek saath ho sakne chahiye.**
