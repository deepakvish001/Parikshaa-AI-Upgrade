In a passing drill there are `n` players, numbered `1` to `n`. The coach gives every player one fixed **partner to pass to**: player `i` always passes to player `to[i]`. A player may be told to pass to himself, and two players may pass to the same partner.

Player `s` starts with the ball. The drill has exactly `k` passes.

**Find who holds the ball after `k` passes, and how many different players have held it.** The players who held it include `s` and the last holder.

Write the function `afterPasses(to, s, k)` (in Python and C: `after_passes`) that returns these two numbers.
