A small film unit is shooting in an old town. There are `n` scenes. Shooting starts with scene `1` and the film is wrapped up after scene `n`. Shooting scene `v` takes `t[v]` minutes.

After a scene, the director picks the next one by lot. There are `m` follow-ups, each written as `a b w`: after scene `a` she may shoot scene `b`, with weight `w`. She picks one follow-up of the current scene with probability `w` divided by the total weight of all follow-ups of that scene. Every scene except `n` has at least one follow-up, scene `n` has none, and no chain of follow-ups ever returns to a scene. **Scene numbers say nothing about the order.**

Let `T` be the total minutes of all the scenes that are shot, including the first and the last. **Find the expected value (average) of `T` and the variance of `T`.** The variance is the average of `(T - E)^2`, where `E` is the average of `T`. It says how far the real time usually is from the average.

Both answers are fractions. Print each as `p * q^-1 mod 998244353`, where the fraction is `p/q` and `q^-1` is the number with `q * q^-1 = 1 (mod 998244353)`.

Write the function `shootStats(n, t, a, b, w)` (in Python and C: `shoot_stats`) that returns the two values.
