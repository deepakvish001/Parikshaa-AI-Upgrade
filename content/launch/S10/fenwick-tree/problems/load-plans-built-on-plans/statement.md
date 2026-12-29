Answer range sums on any old version of a list of house loads.

- Plan `0` is today's load: house `i` needs `load[i]` units.
- Then `m` new plans `1..m` are made. Plan `k` is a **copy of an earlier plan `p`** with the load of one house `h` changed to `x`.
- The earlier plan stays as it was, and many plans may copy the same one.

Then there are `q` questions `v l r`: **in plan `v`, what is the total load of houses `l..r`?**

Write the function `planTotals(n, load, changes, asks)` (in Python and C: `plan_totals`) that returns the answers in order.
