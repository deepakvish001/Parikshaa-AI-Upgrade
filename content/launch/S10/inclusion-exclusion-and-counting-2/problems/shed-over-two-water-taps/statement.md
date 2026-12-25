A plot of land is a grid `W` cells wide and `H` cells high. It has `k` water taps, each in its own cell `(x, y)`: column `x`, row `y`, counted from 1.

A gardener will build a shed that is exactly `a` cells wide and `b` cells high. The shed covers whole cells, lies fully inside the plot, and cannot be turned. It needs water, so it **must cover at least two taps**.

**Count the positions of the shed that cover two or more taps.** Two positions are different if their lower left cells are different.

Write the function `countSpots(W, H, a, b, taps)` (in Python and C: `count_spots`) that returns this count. The answer is exact, not taken modulo anything.
