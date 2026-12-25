A conservation room numbers its palm leaves `1` to `n`. In the morning they are all in **one bundle**, leaf `1` on top, then `2`, and so on down to leaf `n`. During the day bundles are untied and retied. Each command names leaves **by their numbers**, never by place:

- `1 x`: untie the bundle just above leaf `x`. Leaf `x` and everything under it become a bundle of their own. If `x` is already on top, nothing happens.
- `2 x y f`: put the whole bundle that holds `x` **under** the whole bundle that holds `y`. If `f = 1`, first turn the bundle of `x` upside down, so its bottom leaf becomes its top. If `x` and `y` are in the same bundle, nothing happens at all (nothing is turned).
- `3 x`: report the place of leaf `x` in its bundle, counted from the top (the top leaf has place `1`).
- `4 x y`: report how many leaves lie strictly between leaves `x` and `y`, or `-1` if they are in different bundles.

**Answer every command of kind `3` and `4`.** Write the function `bundlePlaces(n, ops)` (in Python and C: `bundle_places`) that returns the answers in order.
