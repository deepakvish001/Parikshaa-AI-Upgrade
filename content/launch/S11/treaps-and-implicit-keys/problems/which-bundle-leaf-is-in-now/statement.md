Leaves are numbered `1` to `n`, at first all in **one bundle** with leaf `1` on top, then `2`, down to leaf `n`. Commands name leaves **by their numbers**, never by place:

- `1 x`: split the bundle just above leaf `x`; `x` and everything under it become their own bundle. If `x` is already on top, nothing happens.
- `2 x y f`: put the whole bundle of `x` **under** the whole bundle of `y`. If `f = 1`, first turn the bundle of `x` upside down. If `x` and `y` are in the same bundle, nothing happens (nothing is turned).
- `3 x`: report the place of leaf `x` in its bundle, counted from the top (the top has place `1`).
- `4 x y`: report how many leaves lie strictly between `x` and `y`, or `-1` if they are in different bundles.

**Answer every command of kind `3` and `4`.** Write the function `bundlePlaces(n, ops)` (in Python and C: `bundle_places`) that returns the answers in order.
