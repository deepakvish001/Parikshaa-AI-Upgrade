There are `n` boxes with sides along the axes; a box holds all points with `x1 ≤ x ≤ x2`, `y1 ≤ y ≤ y2` and `z1 ≤ z ≤ z2`.

**Find the total volume of the space that lies inside at least `k` boxes.**

- Boxes that only touch at a face, an edge or a corner share no volume.
- Every part of space is counted once, even if many more than `k` boxes cover it.

Write the function `thickVolume(boxes, k)` (in Python and C: `thick_volume`) that returns this volume.
