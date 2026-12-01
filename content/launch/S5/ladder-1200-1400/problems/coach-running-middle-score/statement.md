At the district cricket trials in Nagpur, `n` young batters bat one after another, and each one scores some runs. After every batter, coach Deshpande announces the **middle score** of all the scores so far, to show the boys where the batch stands.

The middle score of `m` scores is the score in the middle once they are sorted: the `((m + 1) / 2)`-th smallest, rounding down. For an **even** `m` there are two middle scores, and the coach always announces the **lower** one. Equal scores count separately.

The selectors only want one number at the end. **Print the sum of all `n` middle scores the coach announces.**

For example, with scores `40 10 70 30 50`, the coach announces `40` (just 40), `10` (10 and 40: the lower one), `40` (10 40 70), `30` (10 30 40 70: the lower one) and `40` (10 30 40 50 70). The sum is `160`.

Write a function `middleSum(scores)` (in Python and C: `middle_sum`). There can be 100000 batters, so sorting all the scores again after every batter is too slow. The sum can reach `10^11`: use a 64-bit integer (`long long` in C++ and C, `long` in Java).
