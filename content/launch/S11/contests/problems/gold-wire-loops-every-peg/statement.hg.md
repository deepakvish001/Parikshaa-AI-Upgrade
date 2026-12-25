Sunar Ira `R` rows aur `C` columns wale board par ek wall piece banati hai. Board ke kuch cells me peg hai (`.`), baaki khali hain (`#`).

Wo sone ke taar ke chhote tukde lagati hai. Ek tukda do aise pegs ko jodta hai jo kisi row ya column me **saath-saath** hon. Har possible tukde ka apna daam hai, aur har ek zyada se zyada ek baar lag sakta hai.

Bana hua piece **band loops** ka hona chahiye: har peg se **theek do** taar ke tukde bandhe hon. Loop ek bhi ho sakta hai aur kai bhi.

**Taar ka sabse kam total daam batao, ya `-1` agar ye ho hi nahi sakta.**

Function `cheapestWire(R, C, board, across, down)` likho (Python aur C me: `cheapest_wire`) jo ye daam lautaye. `across[r][c]` cell `(r, c)` se `(r, c+1)` wale tukde ka daam hai, aur `down[r][c]` cell `(r, c)` se `(r+1, c)` wale ka.
