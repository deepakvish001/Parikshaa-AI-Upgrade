**For each plan `l r k`, find the largest allowed cap and how many vehicles go through with it.** `n` vehicles are listed in order; vehicle `i` has type `t_i`.

A plan takes vehicles `l, l+1, ..., r`. With a **cap** `c`, each type with `f` vehicles sends `min(f, c)`. The total must be at most `k`.

`c` is a whole number, `0` or more, and **never larger than the count of the most common type in the plan**.

Write `fairCaps(n, types, plans)` (in Python and C: `fair_caps`) that returns the two numbers of each of the `q` plans, in order.
