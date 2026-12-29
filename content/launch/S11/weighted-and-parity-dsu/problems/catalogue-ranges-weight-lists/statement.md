There are `n` coins, and coin `i` weighs a whole number of milligrams from `lo_i` to `hi_i`. Then `q` reports arrive; report `a b d` says **coin `b` is exactly `d` mg heavier than coin `a`** (negative `d` means lighter).

- A report is **impossible** if no list of weights can obey all the ranges, all reports accepted before it, and this one. It is thrown away; every other report is accepted.
- A *weight list* gives one weight to each of the `n` coins.

**After each report, print the number of weight lists that obey the ranges and all accepted reports, modulo `1000000007`.** For a report that is thrown away, print `NO` instead.

Write the function `weightLists(lo, hi, reports)` (in Python and C: `weight_lists`) that returns one number per report, with `-1` for a thrown away report.
