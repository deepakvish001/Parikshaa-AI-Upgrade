A farmer looks at the next `n` days. Working his fields on day `i` with a rented tractor changes his profit by `a[i]` (it can be negative).

The owner rents the tractor only in **spells**: a spell is a block of neighbouring days, at least `lo` and at most `hi` days long. The farmer has signed for **exactly `k` spells**. Spells may not share a day, but one may start the day right after another ends.

**Find the largest total profit and one choice of `k` spells that gets it.**

Write the function `hireSpells(n, k, lo, hi, a)` (in Python and C: `hire_spells`). It gives the total and the spells as pairs of first and last day, from early to late. If `k` spells do not fit, it says so with the total `-1` and no spells.
