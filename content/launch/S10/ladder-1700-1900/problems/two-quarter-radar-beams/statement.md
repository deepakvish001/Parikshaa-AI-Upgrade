A control tower stands at point `(0, 0)`. Plane `i` is at point `(x_i, y_i)` and has priority `w_i`.

The tower has **two** radar beams. Each beam covers a quarter of the sky: all points whose direction from the tower lies in an angle of exactly 90 degrees, both edges included. There is no range limit. Each beam can be turned to any direction, and the two beams may overlap.

**Find the largest total priority of the planes covered by at least one beam.** A plane covered by both beams counts once.

Write the function `bestTwoBeams(planes)` (in Python and C: `best_two_beams`) that returns the total.
