**Count the ways to plant the orchard that follow all signs, modulo `10^9 + 7`.** There are `n` rows of `m` pits and `k` kinds of saplings, plenty of each. One sapling goes in each pit.

Pits side by side in a row or column are **neighbours**, and each pair has a sign:

- `=`: same kind;
- `!`: different kinds;
- `.`: no rule.

Two ways differ when some pit gets a different kind. A way may use any number of the kinds.

Write `plantingWays(n, m, k, right, down)` (in Python and C: `planting_ways`) that returns this count. `right[i][j]` is the sign between pits `j` and `j + 1` of row `i`, and `down[i][j]` between pit `j` of row `i` and pit `j` of row `i + 1`.
