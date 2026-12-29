Place `m` students who will surely pass into classes so that the average pass rate is as high as possible. There are `n` classes. In class `i`, `p_i` of its `t_i` students are sure to pass, so its **pass rate** is `p_i / t_i`.

Each new student joins exactly one class and will pass for sure, so that class gets one more student and one more pass. You decide the class of each.

**Find the largest possible average of the pass rates of all `n` classes.**

Write the function `bestAverage(p, t, m)` (in Python and C: `best_average`) that returns this average.
