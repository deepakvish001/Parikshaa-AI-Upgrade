The district cricket academy in Nagpur books the indoor nets for its under-16 team. The season has `n` days in a row. On day `i` the nets come with a different set of bowlers and coaches, and coach Deshpande has rated that day with `a[i]` **practice points**.

The team must practise on **exactly `k` days**. The physio has one rule: the boys need a rest day after every practice, so the team **never practises on two days next to each other**.

**For each season, print the largest total of practice points of `k` days with no two of them next to each other.**

`k` is at most `(n + 1) / 2` rounded down, so a plan always exists. Days with equal points can be swapped freely.

There are `t` seasons (test cases). Write the function `bestPoints(a, k)` (in Python and C: `best_points`) that returns the answer for one season. With up to `10^5` days and `k` up to `5·10^4`, a table over every day and every count of days picked is too slow. The total can pass `2^31`: use 64-bit integers.
