A badminton player's rating after each of `n` matches is `r[i]`. Her coach looks for **clean climbs**.

A clean climb is a group of neighbouring matches that:

- has **at least `L`** matches;
- starts with a rating **strictly lower** than every other rating in the group;
- ends with a rating **strictly higher** than every other rating in the group.

**Count the clean climbs.**

Write the function `countClimbs(r, L)` (in Python and C: `count_climbs`).
