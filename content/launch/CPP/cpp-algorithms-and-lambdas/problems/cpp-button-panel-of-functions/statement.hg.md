Festival ki score machine ek number `v` dikhati hai aur us par `n` buttons hain. Har button mein ek action hai, ya kuch nahi. Har nayi value modulo `1000003` li jaati hai aur `0` se `1000002` ke beech rehti hai.

**Class `Panel` likho**, jo `Panel p(n)` se banti hai aur saare buttons khali hote hain:

- `setAdd(b, x)`: `b` dabane par `v` banta hai `v + x`.
- `setMul(b, x)`: `v` banta hai `v * x`.
- `setNeg(b)`: `v` banta hai `-v` (yaani `3` ban jaata hai `1000000`).
- `setCount(b)`: apne counter wala button: pehli press par `v` mein `1` jodta hai, doosri par `2`, aur aise hi aage.
- `clearButton(b)`: button mein kuch nahi rehta.
- `copyButton(a, b)`: `b` ban jaata hai `a` ki copy, counter samet. Baad mein ek ko dabane se doosra nahi badalta.
- `bool press(b, v)`: action `v` par karta hai, ya `b` khali ho to `false` deta hai aur `v` waisa hi rehta hai.
- `save()` saare buttons counters samet yaad rakhta hai; `restore()` unhe wapas laata hai. Kisi `save` se pehle `restore` har button khali kar deta hai. `v` kabhi save nahi hota.
