A campfire burns at the point `(fx, fy)` of a flat meadow. `n` scouts stand around it. Scout `i` stands at `(x, y)`. No scout stands in the fire, but several scouts may stand at the same spot.

Two scouts cannot wave to each other if the fire lies **exactly on the straight segment** between them. Scouts never block the view.

**Count the pairs of scouts that cannot wave to each other.** Two scouts at the same spot are still two scouts.

Write the function `blockedPairs(n, fx, fy, pts)` (in Python and C: `blocked_pairs`) that returns this count.
