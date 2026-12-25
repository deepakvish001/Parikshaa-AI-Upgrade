`n` houses stand in a lane, numbered in order, and their meters show readings `r[1], ..., r[n]`. An auditor will check exactly `k` houses that stand next to each other. A pair of houses in the block is **out of order** if the earlier house has a strictly greater reading than the later one. The auditor likes a calm block, one with few such pairs.

**Find the block of `k` houses with the fewest out-of-order pairs.** If several blocks are equal, take the one that starts first.

Write the function `calmestBlock(n, k, readings)` (in Python and C: `calmest_block`) that returns the number of the first house of the block and its count of pairs.
