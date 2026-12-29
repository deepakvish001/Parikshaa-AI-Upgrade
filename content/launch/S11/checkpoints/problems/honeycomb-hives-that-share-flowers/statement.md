Count the pairs of hives whose bees share at least one cell.

- The land is a plane of hexagonal cells, each named `(a, b)`. It touches exactly six cells: `(a+1, b)`, `(a-1, b)`, `(a, b+1)`, `(a, b-1)`, `(a+1, b-1)`, `(a-1, b+1)`.
- The distance between two cells is the fewest steps from one to the other, each step to a touching cell.
- There are `n` hives. Hive `i` stands in cell `(a[i], b[i])`, and its bees visit every cell at distance at most `r[i]` from it.
- Two hives **share flowers** if at least one cell is visited by the bees of both.

Write the function `sharingPairs(a, b, r)` (in Python and C: `sharing_pairs`). **Return the number of such pairs.**
