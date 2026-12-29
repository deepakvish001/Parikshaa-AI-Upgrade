Every player always passes to the same partner; find who has the ball after `k` passes and how many players held it.

There are `n` players, numbered `1` to `n`. Player `i` always passes to player `to[i]`. A player may pass to himself, and two players may pass to the same partner. Player `s` starts with the ball, and there are exactly `k` passes.

**Return who holds the ball after `k` passes, and how many different players have held it.** The players who held it include `s` and the last holder.

Write the function `afterPasses(to, s, k)` (in Python and C: `after_passes`) that returns these two numbers.
