A carpenter snaps a straight chalk line across a plank. The line passes through the point `start` and runs along the arrow `way`, without end on **both** sides. Nails stick out here and there. For every nail he wants the place on the line that is closest to it, called the **foot**, and the distance from the nail to that foot.

Every place on the line is `start` plus some number $t$ of arrows:

$$f(t) = \text{start} + t \cdot \text{way}$$

Work out on paper first which $t$ makes the distance smallest. There is a short formula, and no search is needed.

**Write `nails_to_line(nails, start, way)`.** `nails` has shape `(n, d)`, one nail in each row; `start` and `way` are 1-D arrays of length `d`. The arrow can have **any length**, not only 1. Return the feet, shape `(n, d)`, and the distances, shape `(n,)`. If `way` holds only zeros, the line is the single point `start`, and that is the foot of every nail. Measure each distance straight from the nail to its foot: subtracting the squares of two nearly equal lengths loses too many digits here. Do not change the inputs.

The program around your function reads the cases and prints the results. If you changed an input, it also prints the line `the inputs were changed`, and the answer is wrong.
