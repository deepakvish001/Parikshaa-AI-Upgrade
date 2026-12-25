Trucks wait to be loaded at the mandi. Truck `i` needs `w[i]` sacks and leaves at minute `d[i]`. One porter works alone from minute `0`. He carries a basket that holds up to `x` sacks. **Each trip takes exactly 1 minute** and serves only one truck.

A truck is **full** if all its `w[i]` sacks are on it by minute `d[i]`. The porter may choose the order of the trips, and may skip trucks.

**Find the smallest basket size `x` with which he can make at least `k` trucks full.** If no basket size is enough, the answer is `-1`.

Write the function `smallestBasket(n, k, w, d)` (in Python and C: `smallest_basket`) that returns it.
