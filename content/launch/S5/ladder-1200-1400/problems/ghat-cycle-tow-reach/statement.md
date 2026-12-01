Every Sunday Arjun cycles up the ghat road from his village near Nashik to the hill temple. The road has `n` marked points, numbered `0` to `n − 1`, and point `i` is at height `h[i]` metres. Arjun starts at point `0` and rides point by point, in order.

Going from point `i` to point `i + 1`:

- if `h[i + 1] ≤ h[i]`, the road is flat or goes down, and the ride is **free**;
- if `h[i + 1] > h[i]`, it is a **climb** of `d = h[i + 1] − h[i]` metres. Arjun pays for it in one of two ways: he spends `d` units of energy, or he holds on to a passing tractor, which tows him up the whole climb at no energy cost.

Arjun has `E` units of energy and can take at most `k` **tows** in the whole ride. He chooses well how to pay for every climb.

**Print two numbers: the largest point Arjun can reach, and the least energy he would need to reach the last point `n − 1` with his `k` tows.**

If the very first climb is already too hard, the first number is `0`. If every climb can take a tow, the second number is `0`.

Write the functions `furthestPoint(h, E, k)` and `leastEnergy(h, k)` (in Python and C: `furthest_point`, `least_energy`). The road can have `10^5` points, and the second number can pass `2^31`: use 64-bit integers.
