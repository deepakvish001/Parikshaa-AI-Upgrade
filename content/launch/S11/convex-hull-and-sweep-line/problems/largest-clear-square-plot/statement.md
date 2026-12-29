A field is a rectangle with corners `(0, 0)` and `(W, H)`, with `n` posts standing in it. Mark one **square** plot.

- The plot must lie inside the field, sides parallel to the field's sides.
- **No post may be strictly inside the plot.** Posts may be on its edges or corners.
- The plot may be placed anywhere, not only at whole-number points.

**Find the largest whole number `s` such that a plot with side `s` can be marked.**

Write the function `largestSquare(w, h, xs, ys)` (in Python and C: `largest_square`) that returns `s`.
