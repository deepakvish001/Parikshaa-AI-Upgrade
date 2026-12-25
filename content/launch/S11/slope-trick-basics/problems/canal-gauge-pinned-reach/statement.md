A canal near Kurnool has `n` reaches, numbered from the tail end `1` to the head `n`. The water level in reach `i` is `h_i` cm now. For water to run from head to tail, the new levels must **never fall** as you go from reach `1` to reach `n`. Equal levels are fine. Changing the level of one reach by 1 cm, up or down, costs `1` unit of work.

An inspector has `q` separate plans. In plan `j`, the gauge of reach `k_j` must read exactly `x_j` cm, and all other reaches may get any whole-number level.

**For each plan, find the smallest total work.** Every plan starts again from the levels `h`.

Write the function `pinnedCosts(h, plans)` (in Python and C: `pinned_costs`) that returns one number per plan, in order. Each plan is a pair `(k, x)`.
