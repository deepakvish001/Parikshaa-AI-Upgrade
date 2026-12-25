A village has streets that run only east-west and north-south, one street for every integer. Its `n` houses stand at street corners: house `i` is at `(x[i], y[i])`. Walking from `(a, b)` to `(c, d)` takes `|a - c| + |b - d|` metres.

One voting booth has to be placed at a corner with **integer coordinates**. It may be at any such corner, also far from all houses or at a house. The officer wants the **longest walk of any house** to be as small as possible.

**Find that smallest longest walk `D`, and the number of corners where the booth gets it.**

Write the function `boothSpots(n, x, y)` (in Python and C: `booth_spots`) that returns `D` and the number of corners.
