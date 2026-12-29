For each of the next `n` days, choose open or closed; an open day `i` earns `v[i]` rupees and a closed day earns nothing. **Find the largest total earning of a valid plan.** If no valid plan exists, the answer is `-1`.

A **stretch** is a longest run of days of the same kind (all open or all closed).

- Every open stretch must have at least `a` and at most `b` days.
- Every closed stretch must have at least `c` and at most `d` days.
- The first and the last stretch follow the same limits.
- The plan may start with either kind.

Write the function `bestEarning(n, a, b, c, d, v)` (in Python and C: `best_earning`) that returns this number.
