A row of `n` sacks lies outside a godown, and sack `i` weighs `w[i]`. A **job** is a stretch of sacks that are next to each other. The porters have an odd way to price it: **the charge of a job is the number of its sacks multiplied by the weight of its lightest sack.**

There are `n(n+1)/2` jobs. Write all their charges in order from smallest to largest, keeping repeated values.

**Find the `k`-th charge in that list.**

Write the function `kthCharge(n, k, w)` (in Python and C: `kth_charge`) that returns it.
