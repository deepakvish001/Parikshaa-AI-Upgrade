You are given the scores of `n` batters in batting order. After every batter, take the **middle score** of all scores so far. **Print the sum of all `n` middle scores.**

The middle score of `m` scores is the `((m + 1) / 2)`-th smallest, rounding down. For an **even** `m` there are two middle scores: take the **lower** one. Equal scores count separately.

For example, with scores `40 10 70 30 50`, the middles are `40` (just 40), `10` (10 and 40: the lower one), `40` (10 40 70), `30` (10 30 40 70: the lower one) and `40` (10 30 40 50 70). The sum is `160`.

Write a function `middleSum(scores)` (in Python and C: `middle_sum`). There can be 100000 batters, so sorting all the scores again after every batter is too slow. The sum can reach `10^11`: use a 64-bit integer (`long long` in C++ and C, `long` in Java).
