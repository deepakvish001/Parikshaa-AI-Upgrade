Find the block of `k` neighbouring houses with the fewest out-of-order pairs.

- `n` houses have readings `r[1], ..., r[n]`.
- A pair in the block is **out of order** if the earlier house has a strictly greater reading than the later one.

**Find the block of `k` houses with the fewest such pairs.** On a tie take the one that starts first.

Write the function `calmestBlock(n, k, readings)` (in Python and C: `calmest_block`) that returns the number of the first house of the block and its count of pairs.
