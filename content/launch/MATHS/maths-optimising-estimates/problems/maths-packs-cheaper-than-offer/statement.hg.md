Dal ke `n` packs hain. Pack `i` `price[i]` rupaye ka hai aur usme `gram[i]` gram hain; uska **rate** `price[i] / gram[i]` hai, exact fraction, bina rounding. `q` customers me har ek ek offer deta hai: `y` gram ke `x` rupaye.

**Har offer ke liye gino kitne packs ka rate `x / y` se strictly kam hai, aur kitno ka theek barabar.**

Function `countCheaper(n, q, price, gram, x, y)` likho (Python aur C me: `count_cheaper`) jo har offer ke liye dono counts lautaye.
