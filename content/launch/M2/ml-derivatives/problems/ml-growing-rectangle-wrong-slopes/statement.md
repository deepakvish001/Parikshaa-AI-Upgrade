A screen shows a rectangle that changes its size all the time. At `n` moments we know its length `u`, its width `v`, and the slope of each: `du` and `dv` say how fast `u` and `v` are changing at that moment.

For every moment we want two slopes:

- the slope of the area $u \cdot v$,
- the slope of the shape number $\frac{u}{v}$. Where `v` is 0 the shape number has no value, so its slope is written as `0.0`.

The starter holds a finished program, but its answers are wrong. The team saw this:

- the length stood still, the width was growing, and the area's slope came out as 0;
- in the same test the shape number was falling, but its slope came out positive;
- a test with whole numbers never shows a slope with decimals.

**Repair `area_and_shape_slopes(u, du, v, dv)`.** All four are 1-D arrays of shape `(n,)`. An array is `int64` when its line has only whole numbers, else `float64`. Return two arrays of shape `(n,)`: the slopes of $u \cdot v$ and the slopes of $\frac{u}{v}$. The numbers can also be negative. Do not change the inputs.
