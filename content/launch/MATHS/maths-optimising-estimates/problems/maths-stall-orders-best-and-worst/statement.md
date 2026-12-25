A market has `n` stalls. Stall `i` earns `a[i]` rupees on every crate it gets; a negative number means that stall loses money on every crate.

There are `m` orders, with `m ≤ n`. Order `j` changes the stock of one stall by `b[j]` crates. A positive `b[j]` sends crates to the stall, a negative `b[j]` takes crates back. Giving order `j` to stall `i` adds `a[i] · b[j]` rupees to the day's total.

**Every order must go to a stall, and no stall can take two orders. Find the largest and the smallest total the day can have.** Stalls without an order add nothing.

Write the function `bestAndWorst(n, m, a, b)` (in Python and C: `best_and_worst`) that returns the two totals.
