Find the fewest taps after which a round lock does not jam.

- The lock has `n` pins in a **circle**, each up (`U`) or down (`D`). The string `pins` lists them clockwise, so the last pin neighbours the first.
- The lock **jams** if somewhere on the circle `k` neighbouring pins all point the same way.
- One tap turns one pin over.

Write the function `fewestTaps(n, k, pins)` (in Python and C: `fewest_taps`). **Return the fewest taps, or `-1` if no number of taps can do it.**
