A panel is a grid of `h` rows and `w` columns of cells. Each cell is switched **on** or left **off**. The cell in row `r`, column `c` has value `v[r][c]` (it can be negative), which you get if it is on.

- Two on cells that **share a side**: you lose `P` points for every such pair.
- Two on cells that **touch only at a corner**: you gain `Q` points for every such pair.

The score is the sum of the values of the on cells, minus the losses, plus the gains. Each pair is counted once.

**Find the largest possible score.** You may leave every cell off, which scores `0`.

Write the function `bestScore(h, w, P, Q, v)` (in Python and C: `best_score`) that returns this score.
