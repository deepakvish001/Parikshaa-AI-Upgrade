**Count the pairs of scouts that cannot wave to each other, because the campfire lies exactly on the straight segment between them.**

- The campfire is at the point `(fx, fy)`. There are `n` scouts, scout `i` at `(x, y)`.
- No scout stands in the fire, but several scouts may stand at the same spot.
- Scouts never block the view.
- Two scouts at the same spot are still two scouts.

Write the function `blockedPairs(n, fx, fy, pts)` (in Python and C: `blocked_pairs`) that returns this count.
