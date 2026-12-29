`n` junctions are joined by `n - 1` pipes, so there is exactly one route between any two junctions. Every pipe has a **friction** and a **rating**.

A run between two junctions is **safe** if the **sum of friction on the route is at most the smallest rating on the route**.

**Count the unordered pairs of different junctions whose run is safe.**

Write the function `count_runs(n, u, v, f, r)` (in C++, Java and JavaScript: `countRuns`). Pipe `i` joins `u[i]` and `v[i]`, with friction `f[i]` and rating `r[i]`.
