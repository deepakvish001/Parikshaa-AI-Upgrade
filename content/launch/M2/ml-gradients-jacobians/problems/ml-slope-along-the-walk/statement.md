For each point, return the slope of a surface along a given direction, and the largest possible slope there.

The **gradient** is the row of slopes along each axis, such as `[east slope, north slope]`. The **slope along a walk** $w$ is how much the height rises per **one unit of distance** in the direction of $w$, at the start. Walks `[3, 4]` and `[30, 40]` point the same way, so give the same slope. The **steepest slope** is the largest slope any direction at the point can have.

**Write `walk_slopes(grads, walks)`.** Both are float arrays of shape `(n, d)`: row `i` of `grads` is the gradient at point `i`, row `i` of `walks` the walk from it.

**Return two 1-D arrays of length `n`:** the slope along each walk, and the steepest slope at each point.

- If every number of a walk is 0, meaning no movement, its slope is `0`.
- An all-0 gradient gives `0` for both.
- A slope along a walk may be negative.

Do not change the inputs. The surrounding program reads the cases and prints the results.
