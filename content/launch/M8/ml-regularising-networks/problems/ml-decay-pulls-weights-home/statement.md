Do one SGD step with momentum, pulling matrix weights a little towards 0 (**weight decay**).

Each parameter array `w` has a gradient `g` and a velocity `v` of its shape. One step does:

$$v_{new} = \beta \cdot v + g$$

$$w_{new} = w - \eta \cdot v_{new} - \eta \cdot \lambda \cdot w$$

$\eta$ is `lr`, $\beta$ is `beta`, $\lambda$ is `decay`. The last part uses the weight from **before** the step and never goes into the velocity.

Only **two-dimensional** arrays (matrices) are decayed, even with a single row or column. For one-dimensional arrays (biases and scales) the last part is left out.

**Write `pull_step(params, velocities, grads, lr, beta, decay)`.** The first three are lists of NumPy arrays in the same order. Return two lists: the new parameters and new velocities. Do not change the arrays you get.

The program starts with velocities of 0, calls it `steps` times with the **same** gradients, and prints the final parameters.
