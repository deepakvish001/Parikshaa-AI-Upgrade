A tea garden near Munnar is a tree of `n` places. Place `1` is the gate, and every other place `v` has one lane that comes from the place `p_v`. A place from which no lane goes on is a **dead end**.

On a morning, every picker starts at the gate and walks down the lanes until a dead end. Each picker chooses the way freely, and many pickers can take the same lane. For the lane to place `v`:

- The first picker on the lane picks leaves worth `c_1` rupees, the second one `c_2`, and so on, up to `c_t`. All later pickers find nothing there. The numbers never go up: `c_1 ≥ c_2 ≥ ... ≥ c_t`.
- **Every** picker who walks the lane pays a toll of `z_v` rupees.

**For every `k = 1, 2, ..., m`, find the largest total income (leaves minus tolls) when exactly `k` pickers walk.** The answers do not depend on each other. An answer can be negative, because all `k` pickers must walk.

Write the function `bestHarvest(n, m, parent, toll, shares)` (in Python and C: `best_harvest`) that returns the `m` numbers.
