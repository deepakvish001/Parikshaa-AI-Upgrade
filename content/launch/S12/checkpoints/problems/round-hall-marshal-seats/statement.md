**Count the valid sets of `k` marshal seats among `n` seats in a circle, modulo `1000000007`.**

- Seats are numbered `1` to `n`; seat `n` is next to seat `1`.
- Exactly `k` seats go to marshals.
- From one marshal to the next marshal around the circle, the number of seats strictly between them must be **at least `a` and at most `b`**. This holds for every pair of neighbouring marshals.
- With only one marshal, the walk goes from that marshal back to the same seat and passes the other `n − 1` seats.
- Marshals are alike, so only the set of seats matters. Two sets are different if some seat is in one and not in the other.

Write the function `countPlans(n, k, a, b)` (in Python and C: `count_plans`).
