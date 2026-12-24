A school has `n` rooms, numbered `1` to `n`, and `m` corridors. A corridor joins two different rooms and takes `w` seconds to walk. No two corridors join the same pair of rooms.

A monitor's **round** is made of **two different corridors that meet in a room**. The round is allowed if the two times together are **at most** `T` seconds, because the bell rings after that.

The order of the two corridors does not matter: a pair of corridors is one round.

**Count the allowed rounds.**

Write the function `countRounds(n, t, a, b, w)` (in Python and C: `count_rounds`). Corridor `i` joins `a[i]` and `b[i]` and takes `w[i]` seconds.
