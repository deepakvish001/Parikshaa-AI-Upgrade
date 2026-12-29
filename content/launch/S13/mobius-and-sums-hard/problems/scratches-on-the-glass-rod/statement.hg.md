**Saare pieces ki fineness ka sum batao, modulo `998244353`.** Glass rod ki length `1` hai. Round `k` me, `k = 1, 2, ..., n`, poori rod `k` barabar hisson me baantkar har do hisson ke beech ke point par nishaan lagta hai. Pehle se nishaan ho to kuch nahi badalta. Round `1` me koi nishaan nahi. Phir rod har nishaan par todi jaati hai.

Har piece ki length `1 / f` hoti hai, `f` whole number, jise **fineness** kehte hain.

`n = 3` par nishaan `1/3`, `1/2`, `2/3` par. Pieces `1/3`, `1/6`, `1/6`, `1/3`, to sum `3 + 6 + 6 + 3 = 18`.

`sumOfFineness(n)` likho (Python aur C me: `sum_of_fineness`) jo ye sum modulo `998244353` lautaye.
