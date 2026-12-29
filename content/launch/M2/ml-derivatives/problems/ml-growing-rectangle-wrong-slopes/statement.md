Repair `area_and_shape_slopes(u, du, v, dv)` so that it returns the correct slopes of $u \cdot v$ and $\frac{u}{v}$.

A rectangle has length `u` and width `v` at `n` moments, and `du`, `dv` say how fast each is changing. For every moment we want:

- the slope of the area $u \cdot v$;
- the slope of $\frac{u}{v}$. Where `v` is 0 this has no value, so write `0.0`.

The starter's answers are wrong:

- the length stood still, the width grew, and the area's slope came out 0;
- in the same test the ratio was falling but its slope came out positive;
- a test with whole numbers never shows a slope with decimals.

**Repair `area_and_shape_slopes(u, du, v, dv)`.** All four are 1-D arrays of shape `(n,)`. An array is `int64` when its line has only whole numbers, else `float64`. Numbers can be negative.

**Return two arrays of shape `(n,)`: the slopes of $u \cdot v$ and of $\frac{u}{v}$.** Do not change the inputs.
