Near a hill village the height of the ground is described by one formula. `x` is how far east you stand, `y` is how far north, both in units of 100 metres:

$$h(x, y) = a x^2 + b x y + c y^2 + d x + e y + g$$

At a point there are two slopes to ask for. The **east slope** is how fast `h` grows when only `x` moves and `y` is held still. The **north slope** is how fast `h` grows when only `y` moves and `x` is held still. They are written

$$\frac{\partial h}{\partial x} \quad \text{and} \quad \frac{\partial h}{\partial y}$$

**Write `two_slopes(coef, points)`.** `coef` is a 1-D float array with the six numbers `a, b, c, d, e, g` in this order. `points` is a float array of shape `(n, 2)`; each row is one `x, y`. Return a float array of shape `(n, 2)`: the exact east slope in column 0 and the exact north slope in column 1, one row for each point, in the same order. Do not change the inputs.

The program around your function reads the cases and prints the results.
