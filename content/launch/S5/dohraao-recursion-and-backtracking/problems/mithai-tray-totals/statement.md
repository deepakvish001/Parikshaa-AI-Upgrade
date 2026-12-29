Count the trays that match given row totals and column totals.

A tray has `r` rows and `c` columns, and **every slot holds between 1 and 9 pieces**. You are given the total of each row and column. Two trays differ if some slot holds a different number.

**Print how many trays match every total.** If none (for example the row and column totals do not add up to the same number), print `0`.

For example, a 2 × 2 tray with rows `3 4` and columns `4 3` can be

```text
1 2        2 1
3 1        2 2
```

and nothing else: 2.

Write recursive `fill(cell)` that fills slots row by row (slot `cell` is row `cell / c`, column `cell % c`, from 0) and returns the number of ways to fill the rest.

Tests have at most `2 · 10^5` **partial trays**: filled row by row up to some slot, from empty to full, where every row and column can still reach its total with 1 to 9 per empty slot.
