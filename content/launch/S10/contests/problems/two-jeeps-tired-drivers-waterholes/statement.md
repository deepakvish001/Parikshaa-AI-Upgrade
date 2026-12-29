Serve `n` visits in the given order with two jeeps, driving as little as possible.

- Places are distances along one straight road. On day `i` one jeep must visit distance `a_i`.
- The two jeeps start at distances `s` and `t`.
- From day 1 on, each day you choose which jeep goes. It drives to `a_i` at cost `|a_i - position|` and stays there. The other does not move.
- **The same jeep may not go on more than `d` days in a row.**

**Find the smallest total distance over all `n` days.**

Write the function `leastDriving(n, d, s, t, a)` (in Python and C: `least_driving`) that returns it. It may not fit in 32 bits.
