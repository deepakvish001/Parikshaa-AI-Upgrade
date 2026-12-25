A prison has `n` cells joined by `n − 1` corridors, so there is exactly one simple route between any two cells.

There are `m` gangs. Gang `i` has members in `k_i` different cells. Its **territory** is every cell that lies on the route between some two of its members, including the member cells. A cell may hold members of several gangs.

**Count the pairs of gangs whose territories share at least one cell.**

Write the function `clashingPairs(n, edges, gangs)` (in Python and C: `clashing_pairs`) that returns this count.
