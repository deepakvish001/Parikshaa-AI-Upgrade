**Split `n` members into two committees with exactly `k` in finance. Find the largest possible value of the smaller of the two strengths.**

- Each member joins exactly one committee: finance or rules. The other `n - k` join rules.
- In finance, member `i` adds `f[i]` to that committee's strength. In rules, the member adds `r[i]` to that one.
- The strength of a committee is the sum over its members, and an empty committee has strength `0`.

Write the function `weakerCommittee(n, k, f, r)` (in Python and C: `weaker_committee`) that returns this value.
