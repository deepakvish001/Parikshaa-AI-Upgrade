`m` cabins are numbered `1` to `m`, and `n ≤ m` crews arrive. **Count the plans in which exactly `t` crews are sleepless, modulo `998244353`.**

- A plan gives every crew one cabin, and no two crews share a cabin.
- Crew `i` cannot sleep in cabins `x[i]` and `y[i]` (if `x[i] = y[i]`, it is just one noisy cabin).
- **Every cabin is noisy for at most two crews.**
- A crew is **sleepless** in a plan if it gets one of its own noisy cabins.

Write the function `countPlans(m, x, y, t)` (in Python and C: `count_plans`) that returns this number.
