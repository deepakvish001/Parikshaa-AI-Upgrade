An irrigation department has `n` canal gates joined by `n - 1` channels. Water starts at gate `1` and can reach every gate through the channels. The old register lists each channel as a pair `u v`, but **it does not say which way the water flows**: `u` may be the side nearer to gate `1`, or `v` may be.

The **feeder** of a gate is the gate just before it on the way from gate `1`. **Find the feeder of every gate.** Gate `1` has no feeder, so write `0` for it.

Write the function `feeders(n, u, v)`. It returns `n` numbers: the feeder of gate `1`, gate `2`, ..., gate `n`.
