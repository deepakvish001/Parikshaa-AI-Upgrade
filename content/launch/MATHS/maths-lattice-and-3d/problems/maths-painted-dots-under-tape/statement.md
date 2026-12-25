A hospital floor is a coordinate plane. A **lattice point** is a point whose `x` and `y` are both integers. A painter put a dot on every lattice point where `x + y` is **even**, and on no other place.

A nurse sticks a straight tape from point `(x1, y1)` to point `(x2, y2)`. Both ends are lattice points.

**For each tape, count the painted dots that lie under it, the two ends included.** The tapes do not affect each other.

Write the function `dotsUnder(x1, y1, x2, y2)` (in Python and C: `dots_under`) that returns this count. A tape whose two ends are the same point covers just that point.
