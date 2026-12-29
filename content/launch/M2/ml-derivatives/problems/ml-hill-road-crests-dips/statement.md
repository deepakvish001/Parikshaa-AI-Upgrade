From height readings taken every `d` metres, count crests, dips and bends, and find the sharpest second slope.

The heights `h` are whole numbers of centimetres. The **slope of a step** is the change between neighbouring readings divided by `d`. The **second slope** at an inner reading is the slope of the step after it minus the slope of the step before it, divided by `d` (positive for a cup shape, negative for a dome).

Count:

- **crests**: the road goes up, may stay level for some steps, then goes down;
- **dips**: it goes down, may stay level, then goes up;
- **bends**: the second slope changes sign. Readings where it is exactly 0 are skipped, so a zero between two different signs is still one bend.

The first and last reading are never a crest or dip.

**Write `road_shape(h, d)`.** `h` is an `int64` array of shape `(n,)` with at least 3 readings; `d` is a float, one of 0.5, 1, 2, 4 and 8.

**Return five values:** crests, dips, bends, the place of the second slope of largest size, and that second slope with its sign. Places count from 0 along `h`, so the first inner reading is place 1. On an exact tie in size (before rounding) take the first. Do not change `h`.
