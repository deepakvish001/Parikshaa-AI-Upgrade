**Place one booth on a grid. Find the smallest possible longest walk `D` from any house, and the number of corners where the booth gets it.**

- `n` houses stand at street corners: house `i` is at `(x[i], y[i])`.
- Walking from `(a, b)` to `(c, d)` takes `|a - c| + |b - d|` metres.
- The booth goes at a corner with **integer coordinates**. It may be at any such corner, also far from all houses or at a house.

Write the function `boothSpots(n, x, y)` (in Python and C: `booth_spots`) that returns `D` and the number of corners.
