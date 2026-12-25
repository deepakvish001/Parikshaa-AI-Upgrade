A gardener has planted `a` saplings in the first plot. The second plot must get `b` saplings, where `b ≥ B`. All `a + b` saplings stand in one line, and the number of ways to decide which places belong to the first plot is `W = C(a + b, a)`.

The gardener wants `W` to be divisible by `p^e`, where `p` is a prime.

**Find the smallest such `b` that is at least `B`.**

Write the function `minSecond(a, B, p, e)` (in Python and C: `min_second`) that returns `b`.
