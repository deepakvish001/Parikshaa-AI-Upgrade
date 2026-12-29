**Find the largest total profit of an estate with exactly `k` pockets, or print `IMPOSSIBLE`.** A hill is a grid of `r` rows and `c` columns. Buying plot `(i, j)` brings `profit[i][j]` rupees (negative is a loss).

You buy at least one plot, and the bought plots must be **connected** through shared sides.

Unbought plots form groups: two are in one group if they touch at a **side or a corner**, or through a chain of such touches. A group is a **pocket** if none of its plots is in the first or last row or column.

Write `bestPurchase(r, c, k, profit)` (in Python and C: `best_purchase`). It returns the largest profit, or the given value for "impossible".
