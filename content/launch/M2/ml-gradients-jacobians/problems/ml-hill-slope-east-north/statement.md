Return the exact partial derivatives of a quadratic height function at each point.

`x` is how far east, `y` how far north, both in units of 100 metres:

$$h(x, y) = a x^2 + b x y + c y^2 + d x + e y + g$$

The **east slope** is how fast `h` grows when only `x` moves; the **north slope**, when only `y` moves:

$$\frac{\partial h}{\partial x} \quad \text{and} \quad \frac{\partial h}{\partial y}$$

**Write `two_slopes(coef, points)`.** `coef` is a 1-D float array of the six numbers `a, b, c, d, e, g` in this order. `points` is a float array of shape `(n, 2)`, one `x, y` per row.

**Return a float array of shape `(n, 2)`**: the east slope in column 0 and the north slope in column 1, in the same order. Do not change the inputs.

The surrounding program reads the cases and prints the results.
