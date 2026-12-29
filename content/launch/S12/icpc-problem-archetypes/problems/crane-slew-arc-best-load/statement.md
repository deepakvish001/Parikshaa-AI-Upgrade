**Find the largest total score of the loads lifted by one swing of a crane.**

- The crane stands at `(0, 0)`. Load `i` is at `(x[i], y[i])` and has score `w[i]`, positive for a good load and negative for a wrong one. There are `n` loads.
- The jib is first turned to **any direction**, not only a whole number of degrees. Then it turns counterclockwise by the angle `T` and stops.
- It lifts **every** load whose direction from the crane lies in the swept part, **including the starting and the final direction**. It cannot skip a load.
- You may also decide not to swing at all, for a total of 0.
- `T` is given by a point `(a, b)`: it is the counterclockwise angle from the positive x-axis to the direction of `(a, b)`, at least 0 and less than 360 degrees.

Write the function `bestSwing(a, b, xs, ys, ws)` (in Python and C: `best_swing`).
