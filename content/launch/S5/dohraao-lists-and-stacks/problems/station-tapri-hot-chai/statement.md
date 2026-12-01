Bhola bhaiya runs a chai tapri on platform 2 of Itarsi Junction. He pours chai into glasses when he has time and keeps the full glasses on a tray. Chai is good only while it is **hot**: a glass poured at minute `g` is still hot at minute `t` if `t − g ≤ h`. A glass exactly `h` minutes old is still hot.

To waste as little as he can, Bhola sells every customer the **oldest glass on the tray that is still hot**. Glasses that have gone cold are thrown away. If no glass on the tray is hot, the customer gets nothing.

You get the day as `n` events, in the order they happen. Their minutes never go down, and events in the same minute keep their order in the list:

- `G t`: a new glass is poured at minute `t` and put on the tray.
- `C t`: a customer comes at minute `t`.

**For every customer, print the minute his glass was poured, or `-1` if he gets nothing.**

For example, with `h = 5`: glasses are poured at minutes 1, 2 and 3. A customer at minute 4 gets the glass of minute 1. A customer at minute 8 finds the glass of minute 2 cold (6 minutes old), so it is thrown away, and he gets the glass of minute 3, which is exactly 5 minutes old and still hot.

Write two functions: `glassReady(t)` and `serveCustomer(t)` (in Python and C: `glass_ready`, `serve_customer`); `serveCustomer` returns the minute of the glass sold, or `-1`. One customer may make Bhola throw away many glasses, but all the calls together must run in `O(n)` time.
