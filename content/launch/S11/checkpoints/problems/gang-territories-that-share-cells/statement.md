Count the pairs of gangs whose territories share at least one cell.

- `n` cells are joined by `n − 1` corridors, with exactly one simple route between any two cells.
- There are `m` gangs. Gang `i` has members in `k_i` different cells.
- A gang's **territory** is every cell on the route between some two of its members, member cells included.
- A cell may hold members of several gangs.

Write the function `clashingPairs(n, edges, gangs)` (in Python and C: `clashing_pairs`). **Return the number of such pairs.**
