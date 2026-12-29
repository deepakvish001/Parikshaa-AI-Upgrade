**Find an order in which all `n` stations can open, or say that there is none.** If several orders are right, any of them is accepted.

- There are `n` stations and `m` two-way tracks. Every station can be reached from every other one.
- One station opens each day, for `n` days.
- Station `s` must open on day 1 and station `t` on day `n`.
- Every evening, any two open stations must be joined by a route that uses only open stations.
- Every evening, any two closed stations must be joined by a route that uses only closed stations.
- One station alone, or no station, is fine for both rules.

Write the function `openingOrder(n, s, t, links)` (in Python and C: `opening_order`) that returns the order, or an empty list if there is none.
