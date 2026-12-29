A grid has `R` rows and `C` columns. Messages move only right and down.

Hut `(i, j)` receives from the hut on its left and the hut above. It sends out `p` copies of everything from the left and `q` copies of everything from above:

`v(i, j) = p · v(i, j−1) + q · v(i−1, j)`

At the border, the left of column `1` is a feeder `v(i, 0) = left[i]`, and above row `1` is a feeder `v(0, j) = top[j]`.

**Find the counts of the last row and of the last column, modulo `998244353`.**

Write the function `relayEdges(p, q, top, left)` (in Python and C: `relay_edges`) that returns both lists.
