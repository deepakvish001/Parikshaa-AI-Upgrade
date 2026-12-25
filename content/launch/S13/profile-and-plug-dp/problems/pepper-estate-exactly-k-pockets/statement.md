A pepper hill in Wayanad is a grid of `r` rows and `c` columns of plots. Buying the plot in row `i`, column `j` brings `profit[i][j]` rupees; a negative number is a loss. A trader buys at least one plot, and the plots he buys must be **connected**: he can walk between any two of them over bought plots, one step at a time over a shared side.

The plots he does not buy form groups. Two such plots are in the same group if they touch at a **side or a corner**, or if a chain of such touches links them. A group is a **pocket** if none of its plots lies in the first or last row or in the first or last column. Birds can live in a pocket in peace, because his land closes it in.

The government gives a permit only for an estate with **exactly `k` pockets**.

**Find the largest total profit of an estate with exactly `k` pockets.** If there is no such estate, print `IMPOSSIBLE`.

Write the function `bestPurchase(r, c, k, profit)` (in Python and C: `best_purchase`). It returns the largest profit, or the given value for "impossible".
