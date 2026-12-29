`n` reaches are numbered `1` to `n`, and the water level in reach `i` is `h_i` cm. The new levels must **never fall** as you go from reach `1` to reach `n`; equal levels are fine. Changing one level by 1 cm, up or down, costs `1` unit of work.

In plan `j`, reach `k_j` must read exactly `x_j` cm, and all other reaches may get any whole-number level. **For each of the `q` plans, find the smallest total work.** Every plan starts again from the levels `h`.

Write the function `pinnedCosts(h, plans)` (in Python and C: `pinned_costs`) that returns one number per plan, in order. Each plan is a pair `(k, x)`.
