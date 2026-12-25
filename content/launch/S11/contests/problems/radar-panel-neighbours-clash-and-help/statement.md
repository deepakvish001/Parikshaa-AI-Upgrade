The asteroid defence centre has a radar panel: a grid of `h` rows and `w` columns of small radar cells. Each cell can be switched **on** or left **off**. The cell in row `r` and column `c` has a value `v[r][c]`, which you get if it is on. A value can be negative.

Cells that are on affect each other:

- Two on cells that **share a side** disturb each other: you lose `P` points for every such pair.
- Two on cells that **touch only at a corner** help each other: you gain `Q` points for every such pair.

The score is the sum of the values of the on cells, minus the losses, plus the gains. Each pair is counted once.

**Find the largest possible score.** You may leave every cell off, which scores `0`.

Write the function `bestScore(h, w, P, Q, v)` (in Python and C: `best_score`) that returns this score.
