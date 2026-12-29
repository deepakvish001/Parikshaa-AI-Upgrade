**Count the ways to share exactly `S` rotis among `n` different hostellers**, modulo `1000000007`.

- Hosteller `i` gets between `l[i]` and `l[i] + c` rotis, both included: at least the `l[i]` they asked for, and nobody more than `c` above that.
- Rotis are all alike, and all `S` must be given out.
- Two ways differ if some hosteller gets a different number.

`C(a, b)` is the number of ways to choose `b` things out of `a`. Write the function `rotiPlans(n, S, c, l)` (in Python and C: `roti_plans`).
