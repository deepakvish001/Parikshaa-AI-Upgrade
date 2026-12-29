Count the ways to choose the heights of `n` towers in a row.

- Tower `i` can have any whole height from `lo[i]` to `hi[i]` metres.
- Every two neighbouring towers must differ by **at least `d` and at most `e`** metres. It does not matter which one is taller.

**Count the ways to choose all `n` heights.** Two ways differ if some tower gets a different height. Print the count modulo `1000000007`.

Write the function `countTowers(n, d, e, lo, hi)` (in Python and C: `count_towers`).
