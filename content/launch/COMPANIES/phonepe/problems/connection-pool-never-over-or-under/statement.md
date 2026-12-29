A pool has `cap` database connections and `s` of them are busy. Next, `a` requests each **take** one connection and `b` requests each **give back** one, one at a time, in an unknown order: `a + b` events in all. **Count the safe orders, modulo `1000000007`.**

- All takes look the same and all give-backs look the same, so an order is a string of `a` letters T and `b` letters G.
- An order is **safe** if, after every event, the number of busy connections is at least `0` and at most `cap`.

Write the function `safeOrders(cap, s, a, b)` (in Python and C: `safe_orders`).
