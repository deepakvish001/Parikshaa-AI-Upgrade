Cut the pile of slips into bundles to get the largest total: points minus the cost of bundles.

There are `n` slips in arrival order, and slip `i` is for meter `meter[i]`. The same meter can appear many times.

A **bundle** is a run of neighbouring slips. Every slip goes into exactly one bundle, and a bundle holds **at most `L`** slips.

A bundle earns **1 point for every meter that has exactly one slip inside it**. A meter with two or more slips there earns nothing. Every bundle costs `F` points.

**Return the largest possible total: points earned minus the cost of all bundles.** It can be negative.

Write the function `bestScore(n, L, F, meter)` (in Python and C: `best_score`).
