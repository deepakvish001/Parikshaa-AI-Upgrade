At the asteroid defence centre a radar dish can point in `p` directions, numbered `0` to `p - 1`. The number `p` is prime. At second `0` the dish points in direction `x0`. If it points in direction `x` at some second, then one second later it points in direction `(a * x + b) mod p`.

There are `k` different **watched directions**. An alert rings at every second at which the dish points in a watched direction.

**Count the alerts in the first `T` seconds, that is, at seconds `0, 1, ..., T - 1`.** A watched direction counts once for every second the dish points at it.

Write the function `countAlerts(p, a, b, x0, T, watched)` (in Python and C: `count_alerts`) that returns this count.
