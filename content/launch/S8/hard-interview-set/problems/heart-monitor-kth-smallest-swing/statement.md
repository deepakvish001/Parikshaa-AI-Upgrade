**Find the `k`-th smallest swing over all windows of `n` pulse readings.**

- A **window** is any group of neighbouring readings, from one reading to all of them.
- The **swing** of a window is its largest reading minus its smallest.

Take the swing of **every** window and sort the list from small to large. Equal values stay as separate entries. The answer is the `k`-th number in that list.

Write the function `kthSwing(pulse, k)` (in Python and C: `kth_swing`).
