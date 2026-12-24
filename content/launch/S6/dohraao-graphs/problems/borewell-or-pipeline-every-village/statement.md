A block wants to stop sending water tankers to its `n` villages. A village can get its own borewell: it costs `b_i` in village `i`. There are also `m` possible pipelines; pipeline `u v c` joins villages `u` and `v` and costs `c`. A pipeline carries water both ways.

A village **has water** if it has a borewell, or if built pipelines lead from it to a village with a borewell.

**Find the smallest total cost that gives every village water.** You choose any set of borewells and pipelines.

Write the function `cheapestWater(n, wells, pipes)` (in Python and C: `cheapest_water`) that returns the cost.
