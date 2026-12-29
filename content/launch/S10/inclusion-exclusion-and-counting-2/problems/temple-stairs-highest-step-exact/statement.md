Count the walks on a stairway from step `a` to step `b` in `n` minutes whose highest step is exactly `h`.

The ground is step `0`. Each minute you move exactly one step, up or down, and never below the ground. After exactly `n` minutes you must be on step `b`.

The walk must **reach step `h` at least once, and never climb higher than `h`**.

**Return the number of walks,** modulo `1000000007`. Two walks are different if in some minute the moves differ.

Write the function `countClimbs(n, a, b, h)` (in Python and C: `count_climbs`).
