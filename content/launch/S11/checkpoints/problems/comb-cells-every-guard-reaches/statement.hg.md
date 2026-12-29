Ek endless hexagonal grid ke wo cells gino jahan saare `n` guard bees pahunch sakti hain.

- Har cell ka naam do integers `(x, y)` hai.
- Ek step me bee `(x, y)` se apne chhe padosiyon me se ek par jaati hai: `(x+1, y)`, `(x−1, y)`, `(x, y+1)`, `(x, y−1)`, `(x+1, y−1)`, `(x−1, y+1)`.
- Guard `i` cell `(x[i], y[i])` me baitha hai aur har us cell tak pahunch sakta hai jo zyada se zyada `r[i]` steps door hai, apne cell tak bhi.

Function `cellsForAll(n, x, y, r)` likho (Python aur C me: `cells_for_all`). **Un cells ki ginti return karo jahan saare `n` guards pahunch sakte hain.**
