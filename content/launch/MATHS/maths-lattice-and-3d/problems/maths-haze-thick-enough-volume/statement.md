A film crew places `n` haze machines in a studio. Each machine fills one box with haze. A box has its sides along the axes: it holds all points with `x1 ≤ x ≤ x2`, `y1 ≤ y ≤ y2` and `z1 ≤ z ≤ z2`.

The camera sees the haze well only where **at least `k` boxes overlap**. Boxes that only touch at a face, an edge or a corner share no volume.

**Find the total volume of the space that lies inside at least `k` boxes.** Every part of space is counted once, even if many more than `k` boxes cover it.

Write the function `thickVolume(boxes, k)` (in Python and C: `thick_volume`) that returns this volume.
