A tiffin kitchen is at point `1` of a town with `n` points. There are `m` **one-way** lanes, and each takes a fixed number of minutes. There are `k` orders, and each order has a delivery point. Two orders can have the same point.

Every order gets its own rider, who starts at the kitchen at minute `0` and takes the fastest route.

**Count the orders that can be delivered within `T` minutes.** Arriving at exactly minute `T` is in time. An order whose point cannot be reached is not counted.

Write the function `ordersInTime(n, lanes, orders, T)` (in Python and C: `orders_in_time`), where each lane is `(u, v, minutes)`.
