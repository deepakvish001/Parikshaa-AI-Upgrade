The mess cook has exactly `S` rotis and `n` hostellers, who are all different people. Hosteller `i` has asked for **at least `l[i]`** rotis. To be fair, the cook also gives nobody more than `c` rotis above that request. So hosteller `i` gets between `l[i]` and `l[i] + c` rotis, both included. Rotis are all alike, and all `S` must be given out.

**Count the ways to share the rotis, modulo `1000000007`.** Two ways differ if some hosteller gets a different number.

`C(a, b)` is the number of ways to choose `b` things out of `a`. Write the function `rotiPlans(n, S, c, l)` (in Python and C: `roti_plans`).
