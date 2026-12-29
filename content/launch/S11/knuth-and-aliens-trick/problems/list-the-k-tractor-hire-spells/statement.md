Working on day `i` of the next `n` days changes the profit by `a[i]` (it can be negative).

A **spell** is a block of neighbouring days, at least `lo` and at most `hi` days long. There must be **exactly `k` spells**. Spells may not share a day, but one may start the day right after another ends.

**Find the largest total profit and one choice of `k` spells that gets it.**

Write the function `hireSpells(n, k, lo, hi, a)` (in Python and C: `hire_spells`). It gives the total and the spells as pairs of first and last day, from early to late. If `k` spells do not fit, the total is `-1` with no spells.
