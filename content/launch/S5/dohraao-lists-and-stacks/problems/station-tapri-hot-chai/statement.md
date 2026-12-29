Serve each customer the oldest glass of chai that is still hot.

A glass poured at minute `g` is still hot at minute `t` if `t − g ≤ h`. A glass that has gone cold is thrown away. There are `n` events in order; minutes never go down, and events in the same minute keep list order:

- `G t`: a new glass is poured at minute `t`.
- `C t`: a customer comes at minute `t` and gets the **oldest hot glass**, or nothing.

**For every customer, print the minute the glass was poured, or `-1`.**

For example, with `h = 5`, glasses at minutes 1, 2 and 3: a customer at minute 4 gets glass 1. At minute 8 glass 2 is cold (6 minutes old) and thrown away; the glass of minute 3, which is exactly 5 minutes old, is served.

Write `glassReady(t)` and `serveCustomer(t)` (in Python and C: `glass_ready`, `serve_customer`); `serveCustomer` returns the glass minute or `-1`. All calls together must run in `O(n)` time.
