A map maker drives a peg into the ground. Near the peg, the height of the ground above the peg is

$$h(x, y) = p \cdot x^2 + q \cdot x y + r \cdot y^2$$

where $x$ is the metres to the east and $y$ the metres to the north. A negative height is below the peg. He ties a rope of length $R$ to the peg and walks the full circle at the end of the rope:

$$x = R \cos\theta, \quad y = R \sin\theta$$

Here $\theta$ (say "theta") is his direction in **degrees**, counted from east towards north.

**Write `around_the_peg(p, q, r, R)`.** The four inputs are float arrays of the same length `n`, one entry for each peg. Return three arrays of length `n`:

- the **highest** height on the circle;
- the **lowest** height on the circle;
- the **direction** of the highest place, from `0` up to but not including `180`.

Opposite points of the circle have the same height, so a highest place always exists in this range. If the whole circle has one height, the direction is `0`; otherwise there is exactly one.

Do it with a formula. Trying many directions is not exact enough.

The program around your function reads the pegs and prints the results.
