A telegraph company built a grid of relay huts with `R` rows and `C` columns. Messages move only to the right and downwards.

Hut `(i, j)` receives from the hut on its left and the hut above it. It sends out `p` copies of everything from the left and `q` copies of everything from above. So its count is `v(i, j) = p · v(i, j−1) + q · v(i−1, j)`.

For the huts at the border, the "hut on the left" of column `1` is a feeder with count `v(i, 0) = left[i]`, and the "hut above" row `1` is a feeder with count `v(0, j) = top[j]`.

**Find the counts of the last row and of the last column, modulo `998244353`.**

Write the function `relayEdges(p, q, top, left)` (in Python and C: `relay_edges`) that returns both lists.
