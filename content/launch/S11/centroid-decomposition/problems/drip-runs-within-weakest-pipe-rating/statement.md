A well feeds a pomegranate farm through `n` drip junctions joined by `n - 1` pipes, so there is exactly one route between any two junctions. Every pipe has a **friction** (how much pressure it eats) and a **rating** (the most pressure it can bear).

Sukhdev wants to send water between two junctions. The pump must be set to the total friction of the whole route, and that pressure reaches every pipe of the route. So a run is **safe** if the **sum of friction on the route is at most the smallest rating on the route**.

**Count the unordered pairs of different junctions whose run is safe.**

Write the function `count_runs(n, u, v, f, r)` (in C++, Java and JavaScript: `countRuns`). Pipe `i` joins `u[i]` and `v[i]`, with friction `f[i]` and rating `r[i]`.
