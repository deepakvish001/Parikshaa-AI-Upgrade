Count the days from `1` to `N` on which two dials show the same mark.

A temple has two dials, each with marks `0` to `m - 1`. Days are numbered `1, 2, 3, ...`. On day `n`:

- the **bell dial** shows `a^n mod m`;
- the **calendar dial** shows `(n + c) mod m`.

A day is special when both show the same mark. **Count the special days among days `1` to `N`.**

Write the function `agreeingDays(a, m, c, N)` (in Python and C: `agreeing_days`) that returns this count.
