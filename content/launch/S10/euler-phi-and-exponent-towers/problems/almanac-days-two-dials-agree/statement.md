A temple has two dials, each with `m` marks, `0` to `m - 1`. Days are numbered `1, 2, 3, ...`.

On day `n`:

- the **bell dial** shows `a^n mod m`;
- the **calendar dial** shows `(n + c) mod m`.

The priest holds a special prayer on every day when both dials show the same mark.

**Count the special days among days `1` to `N`.**

Write the function `agreeingDays(a, m, c, N)` (in Python and C: `agreeing_days`) that returns this count.
