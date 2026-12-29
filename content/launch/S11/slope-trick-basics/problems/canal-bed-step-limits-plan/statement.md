`n` reaches stand in a row, and the bed of reach `i` is at height `a_i` cm. Pick a new whole-number height `h_i` for every reach; it may be negative. Each step must stay in its limits: `lo_i ≤ h_{i+1} - h_i ≤ hi_i`. The total work is the sum of `|h_i - a_i|`.

**Find the smallest total work, and the plan that reaches it.** If many plans need the smallest work, give the one with the smallest `h_1`; among those, the smallest `h_2`; and so on.

Write the function `bedPlan(a, lo, hi)` (in Python and C: `bed_plan`) that returns the work and the `n` heights.
