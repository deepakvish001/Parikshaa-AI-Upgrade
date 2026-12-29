Count the positions of an `a` by `b` shed that cover at least two water taps.

The plot is a grid `W` cells wide and `H` cells high. It has `k` taps, each in its own cell `(x, y)`: column `x`, row `y`, counted from 1.

The shed is exactly `a` cells wide and `b` cells high. It covers whole cells, lies fully inside the plot, and cannot be turned.

Two positions are different if their lower left cells are different. **Return the number of positions covering two or more taps.** The answer is exact, not taken modulo anything.

Write the function `countSpots(W, H, a, b, taps)` (in Python and C: `count_spots`).
