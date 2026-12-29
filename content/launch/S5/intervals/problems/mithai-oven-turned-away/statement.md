A sweet shop has `k` identical ovens and a list of orders with fixed times. Count the orders that are turned away because no oven is free.

Every order is two numbers `l` and `r`: it needs one oven from minute `l` up to minute `r`. The oven is free again the moment minute `r` starts, so an oven whose order ends at minute 30 can take a new order at minute 30.

Orders are handled in order of their start minute `l`. If two have the same `l`, the one written earlier in the register goes first. When an order's start minute comes:

- if at least one oven is free at minute `l`, the order goes into a free oven;
- otherwise the order is **turned away**. It never waits or moves to a later time.

**For each day, print how many orders are turned away** (`0` if every order gets an oven).

Write the function `turnedAway(orders, k)` (in Python and C: `turned_away`) that returns this number for one day. A day can have `5 · 10^4` orders and `k` can be large, so checking every oven for every order is too slow.
