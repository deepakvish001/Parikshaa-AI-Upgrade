A beekeepers' cooperative draws its land as a honeycomb: a plane full of hexagonal cells. A cell is named by two integers `(a, b)`. It touches exactly six cells:

`(a+1, b)`, `(a-1, b)`, `(a, b+1)`, `(a, b-1)`, `(a+1, b-1)`, `(a-1, b+1)`.

The distance between two cells is the smallest number of steps from one to the other, where one step goes to a touching cell.

There are `n` hives. Hive `i` stands in cell `(a[i], b[i])`, and its bees visit every cell at distance at most `r[i]` from it. Two hives **share flowers** if at least one cell is visited by the bees of both.

**Count the pairs of hives that share flowers.**

Write the function `sharingPairs(a, b, r)` (in Python and C: `sharing_pairs`) that returns this count.
