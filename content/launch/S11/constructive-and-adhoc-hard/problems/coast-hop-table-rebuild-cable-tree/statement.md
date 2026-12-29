Rebuild a tree network that agrees with a table of distances between coast lighthouses, or say that the table is wrong.

- The network had `k` **coast lighthouses**, numbered `1..k`, and some **inner towers**, joined by cables into a tree: exactly one path between any two towers.
- Every coast lighthouse had **exactly one** cable; every inner tower had **at least two**.
- `d[i][j]` is the number of cables on the path between coast lighthouses `i` and `j`. The number of inner towers is unknown.

Number the inner towers `k+1, k+2, ..., N` in any way. Any correct network is accepted.

Write the function `coastNetwork(k, d)` (in Python and C: `coast_network`). **Return the cables as pairs of towers, or an empty list if no such network exists.** In C it writes the ends into `eu` and `ev` and returns how many cables there are (0 if none).
