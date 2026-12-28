A survey car drives up to a hill station and writes down the height of the road every `d` metres. The heights `h` are whole numbers of centimetres.

The **slope of a step** is the change of height between two neighbouring readings, divided by `d`. The **second slope** at an inner reading is the slope of the step after it minus the slope of the step before it, divided by `d`. It is positive where the road is shaped like a cup and negative where it is shaped like a dome.

Count three things:

- **crests**: the road goes up, may stay level for some steps, and then goes down;
- **dips**: the road goes down, may stay level for some steps, and then goes up;
- **bends**: the second slope changes from positive to negative or from negative to positive. Readings where it is exactly 0 are skipped, so a zero between two different signs is still one bend.

The first and the last reading are never a crest or a dip.

**Write `road_shape(h, d)`.** `h` is an `int64` array of shape `(n,)` with at least 3 readings, `d` is a float, one of 0.5, 1, 2, 4 and 8. Return five values: the number of crests, of dips, of bends, then the place of the second slope with the largest size (sign left out), and that second slope with its sign. Places count from 0 along `h`, so the first inner reading is place 1. If several have exactly the same size (before any rounding), take the first of them. Do not change `h`.
