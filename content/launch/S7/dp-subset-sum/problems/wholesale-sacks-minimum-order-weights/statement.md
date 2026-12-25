A grain trader in the market orders from a wholesaler who sells `n` kinds of sacks. One sack of kind `i` weighs `w[i]` kg. For each kind the trader either orders **nothing**, or orders **at least `lo[i]` and at most `hi[i]` sacks**. Sacks are never opened.

**How many different total weights from `1` to `m` kg can one order have?** A weight that several orders give is counted once.

Write the function `countOrders(n, m, w, lo, hi)` (in Python and C: `count_orders`) that returns it.
