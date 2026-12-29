**Find the smallest total cost that gives every village water.** You choose any set of borewells and pipelines.

- There are `n` villages. A borewell in village `i` costs `b_i`.
- There are `m` possible pipelines. Pipeline `u v c` joins villages `u` and `v`, costs `c`, and carries water both ways.
- A village **has water** if it has a borewell, or if built pipelines lead from it to a village with a borewell.

Write `cheapestWater(n, wells, pipes)` (in Python and C: `cheapest_water`) that returns the cost.
