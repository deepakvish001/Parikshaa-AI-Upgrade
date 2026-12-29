Find the smallest basket size that lets one porter fill at least `k` trucks on time.

- Truck `i` needs `w[i]` sacks and leaves at minute `d[i]`.
- One porter starts at minute `0` with a basket that holds up to `x` sacks.
- **Each trip takes exactly 1 minute** and serves only one truck.
- A truck is **full** if all its `w[i]` sacks are on it by minute `d[i]`. The porter chooses the order of trips and may skip trucks.

**Find the smallest `x` with which at least `k` trucks become full.** If no size is enough, the answer is `-1`.

Write the function `smallestBasket(n, k, w, d)` (in Python and C: `smallest_basket`) that returns it.
