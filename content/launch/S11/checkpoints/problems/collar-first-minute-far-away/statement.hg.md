Wo pehla minute batao jiske baad janwar apne start se kam se kam `d` doori par ho.

- Janwar `(0, 0)` se shuru karta hai aur har minute ek step chalta hai, string `s` ke hisaab se jisme `N`, `S`, `E`, `W` letters hain.
- `N` se `y` me 1 judta hai, `S` se `y` me 1 ghatta hai, `E` se `x` me 1 judta hai aur `W` se `x` me 1 ghatta hai.
- Wo `s` ko left se right padhta hai, har minute ek letter. `s` khatam hone par phir pehle letter se shuru karta hai, hamesha.

Collar tab alarm bajata hai jab start se doori `|x| + |y|` **kam se kam** `d` ho. Pehla step minute 1 hai.

Function `firstFarMinute(d, s)` likho (Python aur C me: `first_far_minute`). **Alarm ka pehla minute return karo, ya `-1` agar wo kabhi nahi bajta.**
