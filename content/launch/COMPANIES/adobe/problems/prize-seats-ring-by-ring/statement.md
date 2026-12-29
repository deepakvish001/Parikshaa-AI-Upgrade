Walk a grid ring by ring, turning the other way on each ring, and list every `k`-th number. The grid has `rows` rows and `cols` columns. Ring 1 is the outer border, ring 2 is the border of what is left inside it, and so on.

Every ring starts at its top-left chair. Rings 1, 3, 5, ... go **clockwise** (first to the right). Rings 2, 4, 6, ... go **anticlockwise** (first downwards). A ring of only one row is walked from left to right, and of only one column from top to bottom. Each cell is visited exactly once.

**The count does not start again at a new ring.** Pick the numbers of cells `k`, `2k`, `3k`, ... of the walk, and **find them in order.**

Write the function `prizeTokens(grid, k)` (in Python and C: `prize_tokens`) that returns this list.
