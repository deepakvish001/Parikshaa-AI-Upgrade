A museum annexe has `n` rooms. Workmen fit one pneumatic message tube a day for `m` days: on day `i` they fit tube `i` between rooms `u` and `v`. A tube carries messages both ways. Two different rooms can **talk** if tubes lead from one to the other, directly or through other rooms.

The museum wants to know how long a fresh start would take. For a start day `s`, imagine that only the tubes fitted on day `s` or later exist. Tubes of earlier days do not count.

**For every start day `s` from `1` to `m`, find the first day by the end of which at least `P` unordered pairs of different rooms can talk. If that never happens, the answer is `-1`.**

Write the function `firstDays(n, P, tubes)` (in Python and C: `first_days`) that returns the `m` answers.
