A grocery app has just opened in a colony of `n` residents. The residents know each other through `n - 1` friendships, and everyone is connected to everyone through some chain of friends.

Resident `i` is careful: he places his first order only after **at least `t_i` of his direct friends** have ordered. The app can also give resident `i` a free coupon that costs `c_i` rupees. A resident with a coupon orders at once, however many friends have ordered. All coupons are given on the first morning, and after that the app only waits.

A resident with `t_i = 0` orders without any coupon. A value `t_i` larger than his number of friends means that only a coupon can move him.

**Find the smallest total cost of coupons after which every resident has ordered.**

Write the function `cheapestCoupons(n, t, c, edges)` (in Python and C: `cheapest_coupons`).
