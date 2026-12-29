Return the Manhattan distance from the shop to every home.

A place is a list of `d` numbers in metres (east, north, height and so on). You can only walk along one direction at a time, so you walk the full difference in each direction. For shop $s$ and home $i$ with numbers $h_{i1}, \ldots, h_{id}$:

$$w_i = \sum_{j=1}^{d} |h_{ij} - s_j|$$

$|h_{ij} - s_j|$ is the difference without its sign, and $j$ runs over the `d` directions.

**Write `lane_walks(shop, homes)`.** `shop` is a 1-D float array of length `d`. `homes` is a 2-D float array with `n` rows and `d` columns, **one home per row**.

**Return a 1-D array of length `n`: the walk to each home, in row order.** A home at the shop has walk 0. Do not change the inputs.

The surrounding program reads the cases and prints the results.
