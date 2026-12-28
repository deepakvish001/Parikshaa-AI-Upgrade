A cycle rolling downhill does not start afresh every second: it keeps part of the speed it already has. Training steps can do the same.

The loss here is a bowl with its lowest point at 0. Coordinate $i$ has its own steepness $k_i$, so its gradient at the weights $w$ is

$$g_i = k_i \cdot w_i$$

Beside the weights we keep a velocity $v$, one number per coordinate. It starts at 0. Every step does these two things, in this order:

$$v_i = \text{keep} \cdot v_i + g_i$$

$$w_i = w_i - \text{lr} \cdot v_i$$

The gradient is taken at the weights **before** the step, and the second line uses the **new** velocity. The gradient is added whole: it is not multiplied by $1 - \text{keep}$.

**Write `ride_down(start, steep, lr, keep, steps)`.** `start` and `steep` are 1-D arrays of length `d`. Return the whole path: a float array of shape `(steps + 1, d)`, where row 0 is `start` and row `j` holds the weights after `j` steps.

`start` may be an array of whole numbers (integer dtype); the path must still be exact. Do not change the inputs: the program around your function checks this and prints `input changed` if you did.
