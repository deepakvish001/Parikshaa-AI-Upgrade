A safe-cracker looks at a round lock. It has `n` pins in a **circle**, and every pin points up (`U`) or down (`D`). The string `pins` lists them clockwise, so the last pin is a neighbour of the first one.

The lock **jams** if somewhere on the circle `k` neighbouring pins all point the same way. One tap turns one pin over.

**Find the fewest taps after which the lock does not jam.** If no number of taps can do it, the answer is `-1`.

Write the function `fewestTaps(n, k, pins)` (in Python and C: `fewest_taps`) that returns this number.
