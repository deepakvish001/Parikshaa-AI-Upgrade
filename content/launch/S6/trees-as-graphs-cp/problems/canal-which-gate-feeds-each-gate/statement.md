For every gate of a tree rooted at gate `1`, find the gate just before it on the way from gate `1`.

- There are `n` gates joined by `n - 1` channels. Water from gate `1` can reach every gate.
- Each channel is a pair `u v`, but **it does not say which way the water flows**: `u` may be the side nearer to gate `1`, or `v` may be.

**Find the feeder (the gate just before) of every gate.** Gate `1` has no feeder, so write `0` for it.

Write the function `feeders(n, u, v)`. It returns `n` numbers: the feeder of gate `1`, gate `2`, ..., gate `n`.
