Kavita's drip network has `n` junctions joined by `n - 1` pipes, so there is exactly one route between any two junctions. The **distance** between two junctions is the number of pipes on that route.

A small pump can be fitted at any junction. A pump at junction `w` with **reach** `r` waters every junction at distance **at most `r`** from `w`. At the start there are no pumps. You must handle `q` events:

- `1 w r`: the pump at `w` now has reach `r`. If `w` had no pump, fit one. If it had one, only the new reach counts.
- `2 w`: remove the pump at `w`. If there is none, nothing happens.
- `3 u`: **count the pumps that water junction `u`.**

Write the function `reaching_pumps(n, u, v, type, x, r)` (in C++, Java and JavaScript: `reachingPumps`). Pipe `i` joins `u[i]` and `v[i]`. Event `j` is `type[j]` at junction `x[j]`, with reach `r[j]` (0 for types 2 and 3). Return the answers of the type 3 events in order. In C, write them into `out` and return how many there are.
