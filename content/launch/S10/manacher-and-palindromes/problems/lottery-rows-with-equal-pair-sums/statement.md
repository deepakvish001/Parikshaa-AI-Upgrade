Count the blocks of at least `k` numbers in which all mirrored pairs add to the same sum.

`n` tickets hang in one row, and ticket `i` shows the number `a_i`.

A block of neighbouring tickets is **paired** when this is true: add the first and last numbers, then the second and second-last, and so on inwards. **All these sums are equal.** If the block has an odd length, the middle number is added to itself, and that sum must be equal too.

**Return the number of paired blocks with at least `k` tickets.** Blocks at different places count separately.

Write the function `pairSumRows(a, k)` (in Python and C: `pair_sum_rows`).
