**`R` by `C` board ke har peg ko band loops me laane wale taar ka sabse kam total daam batao, ya `-1` agar ye ho hi nahi sakta.**

- Har cell me peg hai (`.`) ya wo khali hai (`#`).
- Taar ka tukda do aise pegs jodta hai jo row ya column me **saath-saath** hon. Har tukde ka apna daam hai aur wo zyada se zyada ek baar lag sakta hai.
- Har peg se **theek do** taar ke tukde bandhe hon. Loop ek bhi ho sakta hai aur kai bhi.

Function `cheapestWire(R, C, board, across, down)` likho (Python aur C me: `cheapest_wire`) jo ye daam lautaye. `across[r][c]` cell `(r, c)` se `(r, c+1)` wale tukde ka daam hai, aur `down[r][c]` cell `(r, c)` se `(r+1, c)` wale ka.
