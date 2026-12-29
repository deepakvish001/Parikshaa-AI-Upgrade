**Functions `pipe(...fns)` aur `compose(...fns)` likho.** Dono kitne bhi one-number functions lete hain, zero bhi, aur ek number wala **ek naya function** lautate hain:

- `pipe(f, g, h)(x)` pehle `f` chalata hai: ye `h(g(f(x)))` hai.
- `compose(f, g, h)(x)` pehle `h` chalata hai: ye `f(g(h(x)))` hai.
- Koi function na ho to naya function `x` ko waisa hi lautata hai.

Line ek baar banti hai aur phir **kai numbers ke liye use hoti hai**. Har baar result wahi aana chahiye.

Machines aur lines program banata hai aur tumhare functions call karta hai.
