Find the fastest way for a signal to get from tower `1` to tower `n`, counting dial turning time.

- Every two-way link has a **travel time** `t` and a **channel** `c`.
- A round dial has channels `1, 2, …, D`. To use a link, the dial must show its channel.
- One step **up** (`x` to `x+1`, and `D` to `1`) takes `a` seconds. One step **down** (`x` to `x−1`, and `1` to `D`) takes `b` seconds.
- The dial can be turned only at a tower, as many steps as you like.
- The signal starts at tower `1` with the dial on `s`.

**Find the smallest total time, travel plus turning.** A tower or link may be passed more than once, and the dial may show anything on arrival.

Write the function `fastestSignal(n, D, a, b, s, links)` (in Python and C: `fastest_signal`) that returns the time, or `-1`.
