A road has `n` points numbered `0` to `n − 1`, and point `i` is at height `h[i]` metres. A cyclist starts at point `0` and rides point by point, in order.

From point `i` to point `i + 1`:

- if `h[i + 1] ≤ h[i]`, the ride is **free**;
- if `h[i + 1] > h[i]`, it is a **climb** of `d = h[i + 1] − h[i]` metres. He either spends `d` units of energy, or takes a **tow**, which covers the whole climb at no energy cost.

He has `E` units of energy and at most `k` tows in the whole ride, and chooses well how to pay for every climb.

**Print two numbers: the largest point he can reach, and the least energy he would need to reach point `n − 1` with his `k` tows.** If the very first climb is too hard, the first number is `0`. If every climb can take a tow, the second is `0`.

Write the functions `furthestPoint(h, E, k)` and `leastEnergy(h, k)` (in Python and C: `furthest_point`, `least_energy`). The road can have `10^5` points, and the second number can pass `2^31`: use 64-bit integers.
