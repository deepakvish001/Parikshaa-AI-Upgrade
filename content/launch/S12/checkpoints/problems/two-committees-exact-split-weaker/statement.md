A new house has `n` members, and each of them must join exactly one of two committees: finance or rules. **Exactly `k` members join finance**, and the other `n - k` join rules.

Member `i` has two numbers. In finance the member adds `f[i]` to the strength of that committee. In rules the member adds `r[i]` to the strength of that one. The strength of a committee is the sum over its members, and an empty committee has strength `0`.

The Speaker wants no committee to be weak.

**Find the largest possible value of the smaller of the two strengths.**

Write the function `weakerCommittee(n, k, f, r)` (in Python and C: `weaker_committee`) that returns this value.
