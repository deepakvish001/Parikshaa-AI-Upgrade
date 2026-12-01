It is the week before Diwali, and Meena's family lives on a very long highway. Positions on the highway are measured in metres from a fixed milestone: east is positive, west is negative. Meena's home is at position `h`, and there are `n` mithai stalls at positions `p[0]`, `p[1]`, ..., `p[n-1]`. Several stalls can stand at the same position.

The **distance** of a stall from home is `|p - h|`. Meena has time to visit only `k` stalls, so she wants the `k` **nearest** ones.

- Nearer stalls come first.
- If two stalls are at the same distance (one on each side of home, or at the same position), the one with the **smaller position** comes first. The same rule decides which stall gets the last place when several are tied for it.

**Print the positions of the `k` nearest stalls in this order.**

Positions fit in a 32-bit `int`, but a distance can be up to `3 · 10^9`, so compute distances with 64-bit numbers (`long long` in C++ and C, `long` in Java).

Write a function `closestK(pos, h, k)` (in Python and C: `closest_k`; in C it also takes `n` and writes into an array `res`) that returns the `k` positions. Do not sort all `n` stalls: use **quickselect** with a random pivot to find the `k` nearest, then sort only those `k`. The stalls may be listed already in order of distance, or all at one spot.
