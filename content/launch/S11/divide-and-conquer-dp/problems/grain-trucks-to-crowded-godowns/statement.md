`n` farms and `m` godowns stand along a straight canal road. Farm `i` is at kilometre `x[i]` and has `w[i]` quintals of grain. Godown `j` is at kilometre `g[j]` and has room for `c[j]` quintals. Both lists are given from left to right.

All the grain of a farm goes to one godown. Order must be kept: each godown takes an unbroken run of farms (possibly none), the first godown takes the first run, the second the next run, and so on, until every farm is taken.

Carting one quintal over one kilometre costs `1` rupee. A godown may be filled beyond its room, but if it gets `e` quintals more than `c[j]`, it pays a fine of `e * e` rupees.

**Find the smallest total of carting cost and fines.**

Write the function `leastCost(n, m, x, w, g, c)` (in Python and C: `least_cost`) that returns it.
