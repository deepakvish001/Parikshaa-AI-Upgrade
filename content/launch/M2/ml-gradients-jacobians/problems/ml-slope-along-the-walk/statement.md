A walker on a hill knows the **gradient** where she stands: the row of slopes along each axis, `[east slope, north slope]`. A machine learning loss has the same thing, only with more axes. She sets off in some direction of her own, and wants the slope along that path.

The **slope along a walk** $w$ is how much the height rises for **one unit of distance** in the direction of $w$, measured right at the start. A walk of `[3, 4]` and a walk of `[30, 40]` point the same way, so they have the same slope. For comparison she also wants the **steepest slope**: the largest slope along a walk that any direction at this point can have.

**Write `walk_slopes(grads, walks)`.** Both are float arrays of shape `(n, d)`: row `i` of `grads` is the gradient at point `i`, row `i` of `walks` is the walk that starts there. Return two 1-D arrays of length `n`: the slope along each walk, and the steepest slope at each point.

If every number of a walk is 0, she goes nowhere: the slope along it is `0`. If a gradient is all 0, both answers are `0`. A slope along a walk may be negative (downhill). Do not change the inputs.

The program around your function reads the cases and prints the results.
