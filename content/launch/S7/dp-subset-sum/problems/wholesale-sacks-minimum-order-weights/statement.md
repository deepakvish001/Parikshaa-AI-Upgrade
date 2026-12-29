Count the total weights up to `m` that an order can have, when each kind is skipped or ordered within limits.

There are `n` kinds of sacks. One sack of kind `i` weighs `w[i]` kg. For each kind you either order **nothing**, or order **at least `lo[i]` and at most `hi[i]` sacks**. Sacks are never opened.

**Return how many different total weights from `1` to `m` kg one order can have.** A weight that several orders give is counted once.

Write the function `countOrders(n, m, w, lo, hi)` (in Python and C: `count_orders`) that returns it.
