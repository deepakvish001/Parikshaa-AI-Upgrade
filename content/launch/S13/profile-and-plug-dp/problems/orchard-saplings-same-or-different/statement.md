An orchard in Himachal has `n` rows of `m` pits. The nursery sells `k` kinds of saplings, and there are enough saplings of every kind. One sapling goes into each pit.

Two pits side by side in a row or in a column are **neighbours**. For each pair of neighbours the owner wrote one sign.

- `=` means the two saplings must be of the same kind.
- `!` means the two saplings must be of different kinds.
- `.` means there is no rule for this pair.

**Count the ways to plant the orchard that follow all signs, modulo `10^9 + 7`.** Two ways are different when some pit gets a different kind. The kinds are all different from each other, and a way may use as few or as many of them as it likes.

Write the function `plantingWays(n, m, k, right, down)` (in Python and C: `planting_ways`) that returns this count. `right[i][j]` is the sign between pits `j` and `j + 1` of row `i`, and `down[i][j]` is the sign between pit `j` of row `i` and pit `j` of row `i + 1`.
