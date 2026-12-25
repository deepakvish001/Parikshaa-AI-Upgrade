A goldsmith school keeps a lamp for its evening exams. The wick is set by a screw with marks `..., -2, -1, 0, 1, 2, ...`, and it stays at one integer mark each evening.

For evening `i` the master wants mark `t_i`. Missing it costs `w_i` points for every mark of difference. The screw is old: from evening `i - 1` to evening `i`, the mark must change by at least `lo_i` and at most `hi_i`. A negative change turns the screw down. The mark of the first evening is free.

**Find the smallest total cost, and one list of marks that has this cost.**

Write the function `wickPlan(n, t, w, lo, hi)` (in Python and C: `wick_plan`).
