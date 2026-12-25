Ek rescue team ne ek nilgai ko point `(0, 0)` par chhoda aur usse tracking collar pehnaya. Janwar ki ek roz ki aadat hai, jo `N`, `S`, `E` aur `W` letters ki string `s` me likhi hai. Har minute wo ek step chalta hai: `N` se `y` me 1 judta hai, `S` se `y` me 1 ghatta hai, `E` se `x` me 1 judta hai aur `W` se `x` me 1 ghatta hai. Wo `s` ko left se right padhta hai, har minute ek letter, aur `s` khatam hone par phir pehle letter se shuru karta hai. Ye hamesha chalta rehta hai.

Collar tab alarm bajata hai jab janwar ki release point se doori `|x| + |y|` **kam se kam** `d` ho.

**Wo pehla minute batao jiske baad alarm bajta hai.** Pehla step minute 1 hai. Agar alarm kabhi nahi bajta, to jawab `-1` hai.

Function `firstFarMinute(d, s)` likho (Python aur C me: `first_far_minute`).
