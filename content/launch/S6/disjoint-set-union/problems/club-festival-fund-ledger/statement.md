A college has `n` students. Each starts in a club of their own, with an empty cash box. The cultural secretary writes three kinds of entries in a ledger:

- `1 a b`: the clubs of `a` and `b` merge, and their cash boxes are poured into one. If they are already one club, nothing happens.
- `2 x v`: `v` rupees are donated to the club that `x` is in.
- `3 x v`: the club that `x` is in wants to spend `v` rupees.

A spend is allowed only if the box holds at least `v` rupees. **For every spend, print the money left in the box after paying, or `-1` if the spend is refused.** A refused spend takes nothing.

Write the function `fundLedger(n, entries)` (in Python and C: `fund_ledger`) that returns one number for each spend, in order.
