For every point (nail), find the closest point on a line and the distance to it.

The line passes through `start` and runs along the arrow `way`, without end on **both** sides:

$$f(t) = \text{start} + t \cdot \text{way}$$

The closest point is the **foot**. A short formula gives the $t$ with the smallest distance, so no search is needed.

**Write `nails_to_line(nails, start, way)`.** `nails` has shape `(n, d)`, one per row; `start` and `way` are 1-D arrays of length `d`. `way` can have **any length**.

**Return the feet, shape `(n, d)`, and the distances, shape `(n,)`.**

- If `way` is all zeros, the line is the single point `start`, which is every foot.
- Measure each distance straight from nail to foot: subtracting squares of two nearly equal lengths loses digits.
- Do not change the inputs; otherwise the program prints `the inputs were changed` and the answer is wrong.

The surrounding program reads the cases and prints the results.
