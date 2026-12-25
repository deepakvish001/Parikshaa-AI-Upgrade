Ek library apni book copies par labels chipkati hai. Har copy program ka banaya **object** `{ title }` hai, aur bahut si copies ka title same hai: do objects matlab do copies.

**Class `Catalogue` likho**:

- `tag(copy, label)`: copy par label lagata hai. `true` return karo, ya pehle se ho to `false`.
- `untag(copy, label)`: label hatata hai. `true` return karo, ya tha hi nahi to `false`.
- `withdraw(copy)`: copy ke saare labels hatata hai. Kitne the wo return karo. Copy par baad mein dobara label lag sakta hai.
- `compare(a, b)`: labels `a` aur `b` ke liye `[both, onlyA, either]` return karo: kitni copies par dono hain, kitni par `a` hai par `b` nahi, aur kitni par kam se kam ek hai.
- `shared(x, y)`: kitne labels `x` aur `y` dono copies par hain.

Jis label ko koi nahi rakhta uski zero copies hain. `a` aur `b` barabar ho sakte hain, aur `x` aur `y` ek hi object ho sakte hain. Hazaaron calls ho sakti hain, isliye ek call har copy ko nahi dekh sakti.
