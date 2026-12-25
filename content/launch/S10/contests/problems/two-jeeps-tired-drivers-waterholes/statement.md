Waterholes lie along one straight road; a waterhole is described by its distance from the gate. On each of the next `n` days, **in the given order**, one jeep must visit the waterhole at distance `a_i`.

The reserve has two jeeps, standing at distances `s` and `t` before day 1. Every day you choose which jeep goes. It drives from where it is to `a_i`, which costs `|a_i - position|`, and stays there. The other jeep does not move. So that drivers can rest, **the same jeep may not go on more than `d` days in a row**.

**Find the smallest total distance driven over all `n` days.**

Write the function `leastDriving(n, d, s, t, a)` (in Python and C: `least_driving`) that returns it. It may not fit in 32 bits.
