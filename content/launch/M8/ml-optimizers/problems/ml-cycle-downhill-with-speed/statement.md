Run gradient descent with momentum and return the whole path.

The loss is a bowl with its lowest point at 0. Coordinate $i$ has steepness $k_i$, so its gradient at $w$ is

$$g_i = k_i \cdot w_i$$

A velocity $v$, one number per coordinate, starts at 0. Every step does, in this order:

$$v_i = \text{keep} \cdot v_i + g_i$$

$$w_i = w_i - \text{lr} \cdot v_i$$

The gradient is taken **before** the step, the second line uses the **new** velocity, and the gradient is added whole (not times $1 - \text{keep}$).

**Write `ride_down(start, steep, lr, keep, steps)`.** `start` and `steep` are 1-D arrays of length `d`. Return a float array of shape `(steps + 1, d)`: row 0 is `start`, row `j` the weights after `j` steps.

`start` may hold whole numbers (integer dtype); the path must still be exact. Do not change the inputs: the program prints `input changed` if you do.
