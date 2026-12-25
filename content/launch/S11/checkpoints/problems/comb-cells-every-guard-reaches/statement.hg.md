Ek bahut bada honeycomb chhe konon wale cells ki ek endless sheet hai. Har cell ka naam do integers `(x, y)` hai. Ek step me bee `(x, y)` se apne chhe padosiyon me se kisi par bhi ja sakti hai:

`(x+1, y)`, `(x−1, y)`, `(x, y+1)`, `(x, y−1)`, `(x+1, y−1)`, `(x−1, y+1)`.

`n` guard bees hain. Guard `i` cell `(x[i], y[i])` me baitha hai aur har us cell tak pahunch sakta hai jo zyada se zyada `r[i]` steps door hai, apne cell tak bhi.

**Gino ki kitne cells aise hain jahan saare `n` guards pahunch sakte hain.**

Function `cellsForAll(n, x, y, r)` likho (Python aur C me: `cells_for_all`) jo ye ginti lautaye.
