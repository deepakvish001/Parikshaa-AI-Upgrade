Ek kirana dukaan dal ke `n` packs bechti hai. Pack `i` ki keemat `price[i]` rupaye hai aur usme `gram[i]` gram dal hai. Uska **rate** `price[i] / gram[i]` hai, exact fraction, bina rounding ke.

`q` customers aate hain. Har ek bahar se mila ek offer batata hai: `y` gram ke `x` rupaye.

**Har offer ke liye gino kitne packs ka rate `x / y` se strictly kam hai, aur kitne packs ka rate theek uske barabar hai.**

Function `countCheaper(n, q, price, gram, x, y)` likho (Python aur C me: `count_cheaper`) jo har offer ke liye dono counts lautaye.
