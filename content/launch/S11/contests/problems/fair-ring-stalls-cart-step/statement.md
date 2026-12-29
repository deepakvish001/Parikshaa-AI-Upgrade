`n` stalls stand in one ring, numbered `0` to `n - 1` in order. A cart starts at stall `0`, goes exactly `k` stalls forward in every move, and stops when it is back at stall `0`.

The step `k` must be from `1` to `L`. A step is good if the cart visits at least `m` different stalls (stall `0` counts).

**Count the good steps `k` from `1` to `L`.**

Write the function `goodSteps(n, L, m)` (in Python and C: `good_steps`) that returns this count.
