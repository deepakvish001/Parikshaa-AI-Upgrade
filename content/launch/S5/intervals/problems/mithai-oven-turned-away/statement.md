Gupta Sweets in Agra bakes to order before Raksha Bandhan. The shop has `k` ovens, all the same. Every order is written in the register as two numbers `l` and `r`: the order needs one oven from minute `l` up to minute `r`. It goes into the oven at minute `l` and comes out at the moment minute `r` starts, so an oven whose order ends at minute 30 can take a new order at minute 30.

The owner, Gupta ji, follows a strict rule. He handles the orders in order of their start minute `l`. If two orders have the same `l`, the one written earlier in the register goes first. When an order's start minute comes:

- if at least one oven is free at minute `l`, the order goes into a free oven (any free oven; they are all the same);
- otherwise the order is **turned away**. It never waits and never moves to a later time.

**For each day, print how many orders are turned away.** If every order gets an oven, print `0`.

Write the function `turnedAway(orders, k)` (in Python and C: `turned_away`) that returns this number for one day. A day can have `5 · 10^4` orders and `k` can be large, so checking every oven for every order is too slow.
