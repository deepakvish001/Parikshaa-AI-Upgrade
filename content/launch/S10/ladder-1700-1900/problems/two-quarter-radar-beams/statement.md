Turn two radar beams of 90 degrees each to cover the largest total priority.

The tower is at `(0, 0)`. Plane `i` is at `(x_i, y_i)` and has priority `w_i`.

Each beam covers all points whose direction from the tower lies in an angle of exactly 90 degrees, both edges included. There is no range limit. Each beam can be turned to any direction, and the two may overlap.

**Return the largest total priority of the planes covered by at least one beam.** A plane covered by both counts once.

Write the function `bestTwoBeams(planes)` (in Python and C: `best_two_beams`).
