In the village of Rampur, the panchayat keeps a map of the farm plots as a grid with `n` rows and `m` columns. Each cell holds the **profit** of one plot this season. A plot that lost money has a **negative** profit.

The panchayat wants to see how the land **around** each plot did. For every plot, they want the **sum of the profits of its neighbours**: the plots just above, below, left and right of it. The plot itself is **not** part of its own sum. A plot on the edge has fewer neighbours, and a spot outside the map adds nothing.

**Print a new grid of the same size where each cell holds the sum of its neighbours.**

Write the function `neighbourSums(g)`. It gets the grid `g` and returns a **new** grid. Every sum must use the profits of the original map, so do not change `g` while you work. The program around it reads the input and prints the grid your function returns.

A plot with no neighbours (a 1 × 1 map) gets 0. A sum can be 0 or negative; print it as it is.
