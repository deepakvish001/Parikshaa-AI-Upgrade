Sharma Sweets packs kaju katli in trays. A tray has `r` rows and `c` columns of slots, and **every slot holds between 1 and 9 pieces**.

Yesterday's tray is gone, but the shop's notebook still has its **row totals** (the pieces in each row) and its **column totals** (the pieces in each column). Ramesh, the shop boy, wonders how many different trays could have had exactly these totals.

Two trays are different if some slot holds a different number of pieces.

**Print how many trays have every row total and every column total exactly as written.** If no tray fits (for example, if the row totals and the column totals do not add up to the same number), print `0`.

For example, a 2 × 2 tray with row totals `3 4` and column totals `4 3` can be

```text
1 2        2 1
3 1        2 2
```

and nothing else, so the answer is 2.

Write a recursive function `fill(cell)` that fills the slots one by one, row by row (slot `cell` is in row `cell / c` and column `cell % c`, counting from 0), and returns the number of ways to fill the rest.

The tests are chosen so that at most `2 · 10^5` **partial trays** exist: trays filled row by row up to some slot, from the empty tray to the full one, in which every row and every column can still be finished with pieces from 1 to 9 per empty slot to reach its total.
