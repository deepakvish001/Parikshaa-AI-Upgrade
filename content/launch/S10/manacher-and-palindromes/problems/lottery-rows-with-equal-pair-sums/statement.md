Meena sells lottery tickets. Her `n` tickets hang in one row, and ticket `i` shows the number `a_i`.

She calls a block of neighbouring tickets **paired** when this is true: add the first and last numbers, then the second and second-last numbers, and so on inwards. **All these sums are equal.** If the block has an odd length, the middle number is added to itself, and that sum must be equal too.

**Count the paired blocks that have at least `k` tickets.** Blocks at different places count separately.

Write the function `pairSumRows(a, k)` (in Python and C: `pair_sum_rows`) that returns the count.
