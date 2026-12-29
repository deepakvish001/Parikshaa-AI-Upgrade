**For each of `q` budgets `x`, count ordered pairs `(a, b)`, `a ≠ b`, whose price is at most `x`.**

A metro has `n` stops and `m` ring lines. Line `i` has a list of stops `s_1, s_2, ..., s_k`; trains go `s_1` to `s_2` to `s_3` and so on, and from `s_k` back to `s_1`, **only in this direction**. Each step is a **section**, so the line has `k` sections. A stop may be listed more than once, but consecutive stops differ. Passengers change lines at any stop. Two lines between the same stops are different sections.

Stopping one section of line `i` costs `w_i`; all other sections keep running. The **price** of `(a, b)` is the smallest total cost of stops after which nobody can travel from `a` to `b` (`0` if already impossible). `(a, b)` and `(b, a)` count separately.

Write `countCheapPairs(n, lines, budgets)` (in Python and C: `count_cheap_pairs`) that returns the `q` counts.
