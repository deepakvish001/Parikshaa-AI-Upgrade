A heart monitor saved `n` pulse readings, one after another. A **window** is any group of neighbouring readings, from one reading to all of them. The **swing** of a window is its largest reading minus its smallest.

A doctor writes down the swing of **every** window, then sorts the list from small to large. Equal values stay as separate entries.

**Find the `k`-th number in the sorted list.**

Write the function `kthSwing(pulse, k)` (in Python and C: `kth_swing`).
