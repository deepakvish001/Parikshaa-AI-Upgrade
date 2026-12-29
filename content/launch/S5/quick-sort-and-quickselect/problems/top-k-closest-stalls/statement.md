Home is at position `h` on a highway, and there are `n` stalls at positions `p[0]`, `p[1]`, ..., `p[n-1]` (several can share one). The **distance** of a stall is `|p - h|`. **Print the positions of the `k` nearest stalls, nearest first.** On equal distance, the **smaller position** comes first, and this rule also decides who takes the last place.

Positions fit in a 32-bit `int`, but a distance can be up to `3 · 10^9`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).

Write a function `closestK(pos, h, k)` (in Python and C: `closest_k`; in C it also takes `n` and writes into an array `res`). Do not sort all `n` stalls: use **quickselect** with a random pivot to find the `k` nearest, then sort only those `k`. The input may already be in distance order, or all at one spot.
