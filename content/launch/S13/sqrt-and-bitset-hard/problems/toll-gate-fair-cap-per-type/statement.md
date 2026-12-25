A camera on the ring road wrote down `n` vehicles in the order they came. Vehicle `i` has type `t_i`.

The office plays "what if" with this list. In each of `q` plans, only the vehicles `l, l+1, ..., r` come to the toll gate, and the gate can let at most `k` vehicles through. To be fair, the office picks one **cap** `c`: from every type, at most `c` vehicles go through. So a type with `f` vehicles in the plan sends `min(f, c)` of them.

The cap must be a whole number, `0` or more, and the total over all types must be at most `k`. The office wants the largest such cap. But raising the cap above the count of the most common type changes nothing, so **the cap is never larger than the count of the most common type in the plan**.

**For each plan, find the largest allowed cap and how many vehicles go through with it.**

Write the function `fairCaps(n, types, plans)` (in Python and C: `fair_caps`) that returns the two numbers of each plan, in order.
