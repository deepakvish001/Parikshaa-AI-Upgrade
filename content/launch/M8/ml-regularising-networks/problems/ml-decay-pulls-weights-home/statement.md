A small model cleans the sound of bus stop announcements. Its weights grow larger every week, so the lab wants each training step to also pull them a little towards 0. This is **weight decay**.

The model has several parameter arrays. Each has a gradient `g` and a velocity `v` of its own shape. One step does this with every array `w`:

$$v_{new} = \beta \cdot v + g$$

$$w_{new} = w - \eta \cdot v_{new} - \eta \cdot \lambda \cdot w$$

Here $\eta$ is the learning rate `lr`, $\beta$ is the momentum `beta` and $\lambda$ is the decay `decay`. The last part is the pull. It uses the weight from **before** the step, and it never goes into the velocity.

Only arrays with **two dimensions** (matrices) are pulled, also when they have a single row or column. For arrays with one dimension (biases and scales) the last part is left out.

**Write `pull_step(params, velocities, grads, lr, beta, decay)`.** The first three are lists of NumPy arrays in the same order. Return two lists: the new parameters and the new velocities. Do not change the arrays you get.

The program around your function starts with velocities of 0, calls it `steps` times, each time with the **same** gradients, and prints the parameters at the end.
