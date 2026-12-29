For each question, find the first day on which the grids of substations `a` and `b` together supply at least `need`.

There are `n` substations, and substation `i` can supply `c_i` units. On day `i` the `i`-th new line joins two substations.

Substations joined by lines, directly or through others, form one **grid**, which can supply the total of its substations.

The **joint supply** on a day is the total of the grid of `a` plus the grid of `b`. If both are in the same grid, that grid is counted **once**.

**Return the first day on which the joint supply is at least `need`.** Day `0` means before any line. If it never happens, the answer is `-1`.

Write the function `firstDays(supply, us, vs, asks_a, asks_b, needs)` (in Python and C: `first_days`) that returns one day for each question.
