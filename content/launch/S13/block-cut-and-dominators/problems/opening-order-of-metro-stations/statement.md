A new metro has `n` stations and `m` two-way tracks. Along the tracks every station can be reached from every other one.

The stations open one by one, one station a day, for `n` days. Station `s` (the depot) must open on day 1 and station `t` (the airport) on day `n`. Every evening two things must hold:

- Passenger trains run only on the open stations. Any two open stations must be joined by a route that uses only open stations.
- Test trains run only on the stations that are still closed. Any two closed stations must be joined by a route that uses only closed stations.

One station alone, or no station, is fine for both rules.

**Find an order in which all `n` stations can open, or say that there is none.** If several orders are right, any of them is accepted.

Write the function `openingOrder(n, s, t, links)` (in Python and C: `opening_order`) that returns the order, or an empty list if there is none.
