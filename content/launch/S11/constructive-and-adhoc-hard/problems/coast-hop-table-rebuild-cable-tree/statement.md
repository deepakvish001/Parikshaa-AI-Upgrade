A group of islands had a telegraph network. It joined `k` **coast lighthouses**, numbered `1..k`, and some **inner towers**. The cables formed a tree: exactly one path between any two towers.

- every coast lighthouse had **exactly one** cable;
- every inner tower had **at least two** cables.

A storm destroyed the map. The keepers only saved a table: `d[i][j]` is the number of cables on the path between coast lighthouses `i` and `j`. They do not even remember how many inner towers there were.

**Rebuild a network that agrees with the whole table, or say that the table is wrong.** Number the inner towers `k+1, k+2, ..., N` in any way. Any correct network is accepted.

Write the function `coastNetwork(k, d)` (in Python and C: `coast_network`) that returns the cables as pairs of towers, or an empty list if no such network exists. In C it writes the ends into `eu` and `ev` and returns how many cables there are (0 if none).
