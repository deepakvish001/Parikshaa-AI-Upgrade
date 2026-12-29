Count the valid rosters of `D` days, and the night duties in all of them together.

A roster covers days `1 … D`. Each day is `0` rest, `1` day duty or `2` night duty. The day before day `1` is a rest day.

A roster is **valid** if:

- there are never more than `A` duty days (kind 1 or 2) in a row;
- a day duty never comes on the day right after a night duty;
- each of `m` fixed days `x_j` has the given kind `t_j`.

**Return the number of valid rosters, and the total number of night duties counted over all valid rosters,** both modulo `998244353`.

Write the function `nightTotals(D, A, fixed)` (in Python and C: `night_totals`) that returns these two numbers.
