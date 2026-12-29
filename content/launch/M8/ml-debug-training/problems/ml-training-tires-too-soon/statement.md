**Find the bug** in a training loop that follows a learning rate plan per **epoch**.

Epochs count from 0. The plan is `base`, `warm`, `every`, `gamma`. All steps of epoch $E$ use one rate:

- warm-up, when $E < \text{warm}$: $\quad r_E = \text{base} \cdot \frac{E + 1}{\text{warm}}$
- later, when $E \ge \text{warm}$: $\quad r_E = \text{base} \cdot \text{gamma}^{q}$, where $q$ is $\frac{E - \text{warm}}{\text{every}}$ rounded down.

With `warm` = 0 there is no warm-up. The class `Schedule` is right and stays as it is: it starts at epoch 0, `rate()` gives the rate of its current epoch, and `step()` moves it to the next epoch.

**`train(X, y, w, size, epochs, sched)` should** take a fresh `Schedule` and in each epoch $E$:

- go through the rows in order, `size` at a time; the last batch holds what is left;
- for each batch of $m$ rows (its own $m$), take the gradient of the mean squared error at the present $w$, step with the rate of this epoch, and note the rate:

$$g = \frac{2}{m} \sum_{i} (x_i \cdot w - y_i) \, x_i \qquad w \leftarrow w - r_E \cdot g$$

Return the final `w` and the list of rates, one per step, in order. Do not change `X`, `y` or `w`.

**What people see.** When all rows fit in one batch the result is a little off. On real data, after a few epochs the weights stand still, far from good ones, and more epochs change nothing. With `warm` 0 and `gamma` 1, everything is right.

**Find what is wrong and repair `train`.**
