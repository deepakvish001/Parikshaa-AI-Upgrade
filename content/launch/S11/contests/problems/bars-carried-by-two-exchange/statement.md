Reorder a row of `n` iron bars using swaps, so that it is as light at the front as possible.

- The bar in the `i`-th stand weighs `a[i]`.
- You may swap **any two** bars, however far apart, only if their weights add up to **at most `W`** (two people must carry both at once).
- You may swap as many times as you like.

Of all rows you can reach, take the one whose first weight is smallest; among those, the one whose second weight is smallest, and so on.

**Print that row.**

Write the function `lightestRow(n, W, a)` (in Python and C: `lightest_row`) that returns the weights in their final order.
