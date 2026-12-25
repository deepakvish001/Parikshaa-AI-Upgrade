A server has a pool of `cap` database connections. Right now `s` of them are busy.

In the next second, `a` requests will each **take** one connection and `b` requests will each **give back** one connection. These `a + b` events happen one at a time, in an order nobody knows yet. All takes look the same and all give-backs look the same, so an order is just a string of `a` letters T and `b` letters G.

An order is **safe** if, after every event, the number of busy connections is at least `0` and at most `cap`.

**Count the safe orders, modulo `1000000007`.**

Write the function `safeOrders(cap, s, a, b)` (in Python and C: `safe_orders`).
