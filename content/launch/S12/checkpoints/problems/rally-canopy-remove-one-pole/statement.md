For an election rally, poles stand in one straight line on a flat ground. Pole `i` stands at position `x` and its top is at height `h`. The poles are numbered `1` to `n` from left to right.

A cloth roof is tied to the top of pole `1` and the top of pole `n`, and pulled tight over the poles. Seen from the side, it is the lowest path from the first top to the last top that never goes below any pole top and never bends upwards (it only turns downwards, like an arch). The **side wall** is the region between the ground and this roof, from the first pole to the last.

To save money, **exactly one pole other than pole `1` and pole `n` is removed**, and the roof is pulled tight again. **Choose the pole that makes the area of the side wall as small as possible.** If several poles give the same smallest area, take the one with the smallest number.

Write the function `removePole(x, h)` (in Python and C: `remove_pole`). It returns the pole's number and **twice** the new area, which is always a whole number.
