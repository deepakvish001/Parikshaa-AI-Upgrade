A canal near Sangamner has `n` reaches in a row. The bed of reach `i` is now at height `a_i` cm. The engineer picks a new whole-number height `h_i` for every reach. A height may be negative.

Each **step** from reach `i` to reach `i+1` must stay in its own limits: `lo_i ≤ h_{i+1} - h_i ≤ hi_i`. Changing one reach by 1 cm costs `1` unit of work, so the total work is the sum of `|h_i - a_i|`.

**Find the smallest total work, and the plan that reaches it.** If many plans need the smallest work, give the one with the smallest `h_1`; among those, the smallest `h_2`; and so on.

Write the function `bedPlan(a, lo, hi)` (in Python and C: `bed_plan`) that returns the work and the `n` heights.
