A field is a rectangle with corners `(0, 0)` and `(W, H)`. It has `n` old boundary posts standing in it. The surveyors want to mark one new **square** plot.

The plot must lie inside the field, with its sides parallel to the sides of the field. **No old post may be strictly inside the plot.** Posts may stand on its edges or corners. The plot may be placed anywhere, not only at whole-number points.

**Find the largest whole number `s` such that a plot with side `s` can be marked.**

Write the function `largestSquare(w, h, xs, ys)` (in Python and C: `largest_square`) that returns `s`.
