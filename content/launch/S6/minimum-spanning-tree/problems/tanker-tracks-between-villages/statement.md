There are `n` villages on a flat, dry plain. Village `i` is at point `(x, y)`. The block office wants dirt tracks so that a water tanker can go from any village to any other village, through other villages if needed.

A track can be made between **any two** villages. A tractor levels it, and it can move straight, sideways or diagonally. So the cost of a track between `(x1, y1)` and `(x2, y2)` is the **larger** of `|x1 - x2|` and `|y1 - y2|`.

**Find the smallest total cost of tracks that connects all villages.** Two villages can be at the same point; a track between them costs `0`.

Write the function `trackCost(n, x, y)` (in Python and C: `track_cost`) that returns this total.
