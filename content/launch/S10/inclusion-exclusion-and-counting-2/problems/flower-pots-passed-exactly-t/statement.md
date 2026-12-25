A garden is a grid of crossings. Every morning Meena walks from the gate `(0, 0)` to the bench `(n, m)`. Each step goes either **east** (`x` grows by 1) or **north** (`y` grows by 1).

`k` crossings have a flower pot. She waters a pot when her walk passes through its crossing, including the gate and the bench. Her can holds water for exactly `t` pots. She wants to use all of it and to water every pot that she passes.

**Count the walks that pass through exactly `t` flower pots,** modulo `1000000007`.

Write the function `countRoutes(n, m, t, pots)` (in Python and C: `count_routes`) that returns this count.
