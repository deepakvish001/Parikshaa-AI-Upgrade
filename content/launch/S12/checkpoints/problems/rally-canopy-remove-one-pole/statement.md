**Remove exactly one pole, other than pole `1` and pole `n`, so that the area of the side wall under the roof is as small as possible.** If several poles give the same smallest area, take the one with the smallest number.

- Poles stand on flat ground in a straight line. Pole `i` stands at position `x` and its top is at height `h`. They are numbered `1` to `n` from left to right.
- A cloth roof is tied to the tops of pole `1` and pole `n` and pulled tight over the poles.
- Seen from the side, the roof is the lowest path from the first top to the last top that never goes below any pole top and only turns downwards, like an arch.
- The **side wall** is the region between the ground and this roof, from the first pole to the last.
- After the pole is removed, the roof is pulled tight again.

Write the function `removePole(x, h)` (in Python and C: `remove_pole`). It returns the pole's number and **twice** the new area, which is always a whole number.
