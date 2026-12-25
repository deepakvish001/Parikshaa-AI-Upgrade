A tower crane stands at the point `(0, 0)`. Around it lie `n` loads. Load `i` is at the point `(x[i], y[i])` and has a score `w[i]`. A good load has a positive score and a wrong load has a negative score.

The crane makes **one swing**. The operator first turns the jib to **any direction he likes**, not only a whole number of degrees. Then the jib turns counterclockwise by the angle `T` and stops. The jib lifts **every** load whose direction from the crane lies in the swept part, **including the starting and the final direction**. It cannot skip a load. The operator may also decide not to swing at all, for a total of 0.

The angle `T` is given by a point `(a, b)`: it is the counterclockwise angle from the positive x-axis to the direction of `(a, b)`, at least 0 and less than 360 degrees.

**Find the largest total score of the lifted loads.**

Write the function `bestSwing(a, b, xs, ys, ws)` (in Python and C: `best_swing`).
