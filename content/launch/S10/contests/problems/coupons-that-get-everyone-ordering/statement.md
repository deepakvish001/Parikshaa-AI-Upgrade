Find the smallest total cost of coupons that makes all `n` residents order.

- The residents are joined by `n - 1` friendships, and everyone is connected to everyone through some chain of friends.
- Resident `i` places the first order only after **at least `t_i` of their direct friends** have ordered.
- A free coupon for resident `i` costs `c_i` rupees. A resident with a coupon orders at once, however many friends have ordered.
- All coupons are given on the first morning; after that the app only waits.
- A resident with `t_i = 0` orders without a coupon. If `t_i` is larger than the number of friends, only a coupon works.

**Return the smallest total cost after which every resident has ordered.**

Write the function `cheapestCoupons(n, t, c, edges)` (in Python and C: `cheapest_coupons`).
