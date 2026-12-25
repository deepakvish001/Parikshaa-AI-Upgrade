A row of `n` sacks has weights `w[1], ..., w[n]`. A foreman gives a **stretch** (sacks next to each other) of at least `t` sacks to two porters.

The senior porter looks at the `t` heaviest sacks of the stretch, and the junior looks at the `t` lightest. Each one adds up his `t` weights. The two groups are chosen separately, so in a short stretch one sack may be in both.

The stretch is **fair** if the senior's total minus the junior's total is at most `d`.

**Find the number of sacks in the longest fair stretch.**

Write the function `longestFair(n, t, d, w)` (in Python and C: `longest_fair`) that returns it.
