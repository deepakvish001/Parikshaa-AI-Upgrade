Change slab heights at the least cost so that no slab is lower than the one before it.

Slab `i` is `a[i]` cm high, for `n` slabs. The new whole-number heights `b[0], b[1], ..., b[n-1]` must satisfy `b[0] ≤ b[1] ≤ ... ≤ b[n-1]`. Raising or lowering a slab by 1 cm costs ₹1, so the cost is `|a[0] - b[0]| + |a[1] - b[1]| + ... + |a[n-1] - b[n-1]|`.

There are `t` galis. **For each, print the smallest total cost.** Slabs already non-decreasing cost 0.

Write `cheapestCost(a)` (in Python and C: `cheapest_cost`). With up to `10^5` slabs and `10^5` different heights, a slab-by-height table is too slow. The cost can pass `2^31`: use 64-bit integers.
