Salim runs a small tailor shop in town. He has planned the next `n` days. If he keeps the shop open on day `i`, he earns `v[i]` rupees from that day's stitching orders. A closed day earns nothing.

The plan splits the days into **stretches**: a stretch is a longest run of days of the same kind (all open or all closed).

- Every open stretch must have at least `a` and at most `b` days.
- Every closed stretch must have at least `c` and at most `d` days.

The first and the last stretch follow the same limits. The plan may start with either kind.

**Find the largest total earning of a valid plan.** If no valid plan exists, the answer is `-1`.

Write the function `bestEarning(n, a, b, c, d, v)` (in Python and C: `best_earning`) that returns this number.
