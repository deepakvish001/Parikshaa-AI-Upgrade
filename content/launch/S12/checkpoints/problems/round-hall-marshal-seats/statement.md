The new parliament hall is round. It has `n` seats in one circle, numbered `1` to `n`; seat `n` is next to seat `1`. The Speaker wants to give exactly `k` of these seats to marshals.

Walk around the circle from one marshal to the next marshal. The number of seats strictly between them must be **at least `a` and at most `b`**. This must hold for every pair of neighbouring marshals. With only one marshal, the walk goes from that marshal back to the same seat and passes the other `n − 1` seats.

**Count the valid sets of marshal seats.** Marshals are alike, so only the set of seats matters. Two sets are different if some seat is in one and not in the other. The count can be huge, so give it modulo `1000000007`.

Write the function `countPlans(n, k, a, b)` (in Python and C: `count_plans`).
