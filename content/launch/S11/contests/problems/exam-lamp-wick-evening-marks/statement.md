A lamp's wick is set by a screw with marks `..., -2, -1, 0, 1, 2, ...`, at one integer mark each evening. **Find the smallest total cost, and one list of marks that has this cost.**

- For evening `i` the wanted mark is `t_i`. Each mark of difference from it costs `w_i` points.
- From evening `i - 1` to evening `i`, the mark must change by at least `lo_i` and at most `hi_i`. A negative change turns the screw down.
- The mark of the first evening is free.

Write the function `wickPlan(n, t, w, lo, hi)` (in Python and C: `wick_plan`).
