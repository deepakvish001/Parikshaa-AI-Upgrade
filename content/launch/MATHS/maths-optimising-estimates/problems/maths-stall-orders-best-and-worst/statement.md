There are `n` stalls; stall `i` earns `a[i]` rupees per crate (a negative number means it loses money). There are `m` orders, `m ≤ n`; order `j` changes one stall's stock by `b[j]` crates (negative takes crates back). Giving order `j` to stall `i` adds `a[i] · b[j]` rupees to the day's total.

**Every order must go to a stall, and no stall can take two orders. Find the largest and the smallest total possible.** Stalls without an order add nothing.

Write the function `bestAndWorst(n, m, a, b)` (in Python and C: `best_and_worst`) that returns the two totals.
