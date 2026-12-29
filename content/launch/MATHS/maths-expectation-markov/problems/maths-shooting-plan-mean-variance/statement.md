There are `n` scenes. Shooting starts with scene `1` and ends after scene `n`; scene `v` takes `t[v]` minutes. `T` is the total minutes of all scenes shot, including the first and the last. **Find the expected value (average) of `T` and the variance of `T`.**

- There are `m` follow-ups `a b w`: after scene `a` you may shoot scene `b`, with weight `w`. A follow-up is picked with probability `w` divided by the total weight of all follow-ups of that scene.
- Every scene except `n` has at least one follow-up, `n` has none, and no chain of follow-ups returns to a scene. **Scene numbers say nothing about the order.**
- The variance is the average of `(T - E)^2`, where `E` is the average of `T`.

Both answers are fractions. Print each `p/q` as `p * q^-1 mod 998244353`, where `q^-1` is the number with `q * q^-1 = 1 (mod 998244353)`.

Write the function `shootStats(n, t, a, b, w)` (in Python and C: `shoot_stats`) that returns the two values.
