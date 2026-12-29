Tumhe `n` rows aur `n` columns ka square grid milta hai. Har cell me **kamaya** paisa hai, aur loss negative hai. **Main road** (main diagonal) `g[0][0]`, `g[1][1]`, ..., `g[n - 1][n - 1]` se jaati hai. **Doosri road** `g[0][n - 1]`, `g[1][n - 2]`, ..., `g[n - 1][0]` se.

Dono roads ka sum nikaalo. **Dono sums ka difference bina sign ke print karo.**

Function `diagonalDifference(g)` likho. Ise square grid `g` milta hai, aur ye wahi number lautata hai. Baaki program input padhta hai aur tumhara function jo lautata hai wo print karta hai.

Jab `n` odd ho, beech ka block dono sadkon par hota hai; use dono sums me gino. Ek sum 2.5·10^11 tak bada ho sakta hai, isliye wo 32-bit `int` me nahi aata.
