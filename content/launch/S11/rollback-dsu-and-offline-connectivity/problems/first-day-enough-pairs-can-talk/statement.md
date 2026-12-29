There are `n` rooms, and on day `i`, for `m` days, a two-way tube `i` is fitted between rooms `u` and `v`. Two different rooms can **talk** if tubes lead from one to the other, directly or through other rooms. For a start day `s`, only the tubes fitted on day `s` or later exist.

**For every start day `s` from `1` to `m`, find the first day by the end of which at least `P` unordered pairs of different rooms can talk. If that never happens, the answer is `-1`.**

Write the function `firstDays(n, P, tubes)` (in Python and C: `first_days`) that returns the `m` answers.
