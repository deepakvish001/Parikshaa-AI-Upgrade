Find the highest and lowest height on a circle of radius $R$, and the direction of the highest place.

The height of the ground above the centre point is

$$h(x, y) = p \cdot x^2 + q \cdot x y + r \cdot y^2$$

where $x$ is metres to the east and $y$ metres to the north. A negative height is below the centre. On the circle

$$x = R \cos\theta, \quad y = R \sin\theta$$

with $\theta$ the direction in **degrees**, counted from east towards north.

**Write `around_the_peg(p, q, r, R)`.** The four inputs are float arrays of the same length `n`, one entry per peg (centre point).

**Return three arrays of length `n`:**

- the **highest** height on the circle;
- the **lowest** height on the circle;
- the **direction** of the highest place, from `0` up to but not including `180`.

Opposite points have the same height, so a highest place always exists in this range. If the whole circle has one height, the direction is `0`; otherwise there is exactly one.

Use a formula: trying many directions is not exact enough. The surrounding program reads the pegs and prints the results.
