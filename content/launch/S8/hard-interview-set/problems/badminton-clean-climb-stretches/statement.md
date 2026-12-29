**Count the clean climbs in an array of ratings `r`.** It has `n` values; `r[i]` is the rating after match `i`.

A **clean climb** is a group of neighbouring matches that:

- has **at least `L`** matches;
- starts with a rating **strictly lower** than every other rating in the group;
- ends with a rating **strictly higher** than every other rating in the group.

Write the function `countClimbs(r, L)` (in Python and C: `count_climbs`).
