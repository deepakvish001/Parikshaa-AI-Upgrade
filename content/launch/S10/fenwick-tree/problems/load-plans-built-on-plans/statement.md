An engineer plans the load of `n` houses. Plan `0` is today's load: house `i` needs `load[i]` units.

Then `m` new plans are made, numbered `1..m`. Plan `k` is a **copy of an earlier plan `p`** in which the load of one house `h` is changed to `x`. The earlier plan itself stays as it was, and many plans may be copied from the same one.

After all plans are made there are `q` questions `v l r`: **in plan `v`, what is the total load of houses `l..r`?**

Write the function `planTotals(n, load, changes, asks)` (in Python and C: `plan_totals`) that returns the answers in order.
