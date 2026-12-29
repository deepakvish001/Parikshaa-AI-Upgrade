A probe has `n` modules. A log lists `m` cables in order; cable `i` joins modules `u_i` and `v_i`. The same two modules may appear in several cables.

One **unbroken run** of the log is installed: all cables `l, l+1, …, r`, and no others. A run can fly only if both hold:

1. every module can reach every other module through the installed cables;
2. every module can be given power rail **A** or **B** so that each installed cable joins two modules on different rails.

**Count the runs `(l, r)` with `1 ≤ l ≤ r ≤ m` that can fly.** Runs are different if `l` or `r` differs, even if they contain equal cables.

Write the function `countRuns(n, edges)` (in Python and C: `count_runs`) that returns the number of such runs.
