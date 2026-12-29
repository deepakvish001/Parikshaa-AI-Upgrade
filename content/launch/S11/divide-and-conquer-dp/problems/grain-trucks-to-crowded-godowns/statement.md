`n` farms and `m` godowns stand along a road. Farm `i` is at kilometre `x[i]` with `w[i]` quintals of grain. Godown `j` is at kilometre `g[j]` with room for `c[j]` quintals. Both lists are given left to right.

All grain of a farm goes to one godown. Order is kept: each godown takes an unbroken run of farms (possibly none), the first godown the first run, the second the next, and so on, until every farm is taken.

Carting one quintal one kilometre costs `1` rupee. A godown may be overfilled: `e` quintals more than `c[j]` costs a fine of `e * e` rupees.

**Find the smallest total of carting cost and fines.**

Write the function `leastCost(n, m, x, w, g, c)` (in Python and C: `least_cost`) that returns it.
