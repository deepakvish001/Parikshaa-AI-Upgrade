A space station has `m` cabins, numbered `1` to `m`, and `n ≤ m` crews are about to arrive. Every crew gets one cabin, and no two crews share a cabin.

Crew `i` cannot sleep in cabins `x[i]` and `y[i]` because of engine noise there (if `x[i] = y[i]`, it is just one noisy cabin). The station was built so that **every cabin is noisy for at most two crews**.

A plan says which cabin each crew gets. A crew is **sleepless** in a plan if it gets one of its own noisy cabins.

**Count the plans in which exactly `t` crews are sleepless, modulo `998244353`.**

Write the function `countPlans(m, x, y, t)` (in Python and C: `count_plans`) that returns this number.
