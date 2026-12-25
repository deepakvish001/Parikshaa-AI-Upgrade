The electricity board office has `n` complaint slips in a pile, in the order they arrived. Slip `i` was filed for meter number `meter[i]`. The same meter can appear many times.

The clerk cuts the pile into **bundles**. A bundle is a run of slips next to each other, every slip goes into exactly one bundle, and a bundle holds **at most `L`** slips.

A bundle earns **1 point for every meter that has exactly one slip inside it**. A meter with two or more slips in that bundle earns nothing there. Every bundle also costs `F` points for stationery.

**Find the largest possible total: points earned minus the cost of all bundles.** It can be negative.

Write the function `bestScore(n, L, F, meter)` (in Python and C: `best_score`) that returns it.
