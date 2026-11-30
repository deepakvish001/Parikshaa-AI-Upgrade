**Circular array.** Food stalls stand on a parikrama path around a temple, in a circle. So a block may wrap from the last stall back to the first. If the best block does not wrap, plain Kadane finds it. A wrapping block leaves out 1 normal block in the middle, so leave out the **worst** block. The answer is `max(plainBest, total - worstBlock)`. You get `worstBlock` from Kadane with min in place of max.

There is 1 guard. If every number is negative, `total - worstBlock` is 0, which is the empty block. Return `plainBest` then.

For the ring `6, -2, -9, 4, 3, -8, 5`, plain Kadane gives 7, from 4 + 3. The total is -1. The worst block is -12, from -2 to -8. So the wrap gives -1 - (-12) = 11. That is 5 + 6, across the join.

**Maximum product.** A mobile game multiplies your score by each number in a block. A negative number flips the sign, so the smallest product can turn into the biggest. Keep 2 values for blocks that end at `i`: `hi`, the biggest product, and `lo`, the smallest. When `x < 0`, swap them first. Then `hi = max(x, hi * x)` and `lo = min(x, lo * x)`. A 0 sets both to 0, so nothing is carried across it. For `3, -2, 4, -1, 0, 5, -6, -2`, the answer is 60, from 5 · -6 · -2. Products grow fast: use 64 bits and check the limits.

**At least k long.** Kavya's gym plan needs a stretch of at least 3 days. Kadane alone may pick 1 great day. Use prefix sums instead: the sum of `a[l..r-1]` is `P[r] - P[l]`. For each `r ≥ k`, subtract the smallest `P[l]` with `l ≤ r - k`. Keep that minimum as `r` moves, so it stays O(n). For `-2, 8, -5, -4, 3, 1, -1, 2`, any length gives 8 from 1 day. At least 3 days gives 5, from 3 + 1 - 1 + 2.

**Worked example 3** runs all 3 variants.
