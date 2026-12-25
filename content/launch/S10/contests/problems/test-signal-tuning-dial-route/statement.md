A field crew sends a test signal from tower `1` to tower `n` over radio links. Every link joins two towers, works in both directions, has a **travel time** `t` and a **channel** `c`.

The signal carries a round dial with the channels `1, 2, …, D`. Before the signal can use a link, the dial must show the channel of that link. Turning **up** by one step (`x` to `x+1`, and `D` to `1`) takes `a` seconds. Turning **down** by one step (`x` to `x−1`, and `1` to `D`) takes `b` seconds. The dial can be turned only while the signal is at a tower, as many steps as you like. At the start the signal is at tower `1` and the dial shows `s`.

**Find the smallest total time, travel plus turning, for the signal to reach tower `n`.** It may pass a tower or a link more than once. The dial may show anything when it arrives.

Write the function `fastestSignal(n, D, a, b, s, links)` (in Python and C: `fastest_signal`) that returns the time, or `-1`.
