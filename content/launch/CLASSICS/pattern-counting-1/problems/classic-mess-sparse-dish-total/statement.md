The hostel mess has a very long menu: dishes are numbered `1` to `n`. On one day only a few dishes have a non-zero **plate count** (returned plates can make it negative), and only a few have a non-zero **gain per plate** (a loss is negative). Every dish that is not listed has the value 0.

**Find the total gain of the day: the sum, over all dishes, of plate count times gain per plate.**

Write the function `sparseDot(aDish, aValue, bDish, bValue)` (in Python and C: `sparse_dot`). The first two lists give the non-zero plate counts, the last two the non-zero gains.
