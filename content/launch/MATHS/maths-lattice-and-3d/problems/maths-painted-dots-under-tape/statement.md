There is a painted dot on every **lattice point** (both `x` and `y` integers) where `x + y` is **even**, and nowhere else. A straight tape goes from `(x1, y1)` to `(x2, y2)`, both lattice points.

**For each tape, count the painted dots that lie under it, the two ends included.**

- The tapes do not affect each other.
- A tape whose two ends are the same point covers just that point.

Write the function `dotsUnder(x1, y1, x2, y2)` (in Python and C: `dots_under`) that returns this count.
