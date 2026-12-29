A mosaic grows from `1` tile to exactly `N` tiles; in one step the number of tiles is multiplied by a **prime**. **Count the different ways to grow it without ever having a cracked size, modulo `10^9 + 7`.**

- A size is the number of tiles after some step; the starting size `1` and the final size `N` are sizes too.
- You get a list of **cracked** sizes. The mosaic may never have one, not even at the start or at the end.
- Two ways are different if the order of the multipliers is different. So for `N = 6`, "times 2, then times 3" and "times 3, then times 2" are two ways.

Write the function `countGrowths(N, cracked)` (in Python and C: `count_growths`).
