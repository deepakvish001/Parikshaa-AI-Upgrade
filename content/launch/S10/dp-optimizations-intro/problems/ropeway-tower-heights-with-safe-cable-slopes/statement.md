A ropeway is being built to the village of Devgaon. It has `n` towers in a row. Tower `i` can be built with any whole height from `lo[i]` to `hi[i]` metres.

The cable must slope enough for water to run off it, but not so much that it snaps. So the heights of every two neighbouring towers must differ by **at least `d` and at most `e`** metres. It does not matter which of the two is taller.

**Count the ways to choose all `n` heights.** Two ways are different if some tower gets a different height. Print the count modulo `1000000007`.

Write the function `countTowers(n, d, e, lo, hi)` (in Python and C: `count_towers`).
