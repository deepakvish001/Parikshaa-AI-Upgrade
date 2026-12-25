A museum has `n` old coins. The catalogue says that coin `i` weighs a whole number of milligrams from `lo_i` to `hi_i`. A curator now compares coins on a balance and writes `q` reports, one after another. The report `a b d` says: **coin `b` is exactly `d` mg heavier than coin `a`** (a negative `d` means it is lighter).

A report is **impossible** if no list of weights can obey all the catalogue ranges, all reports accepted before it, and this report too. An impossible report is thrown away. Every other report is accepted.

A *weight list* gives one weight to each of the `n` coins. **After each report, print the number of weight lists that obey the ranges and all accepted reports, modulo `1000000007`.** For a report that is thrown away, print `NO` instead.

Write the function `weightLists(lo, hi, reports)` (in Python and C: `weight_lists`) that returns one number per report, with `-1` for a thrown away report.
