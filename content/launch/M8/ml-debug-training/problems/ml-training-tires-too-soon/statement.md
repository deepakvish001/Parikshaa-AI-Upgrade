A housing society wants to know each evening how much water to pump for tomorrow. A lab trains a small model on past days, and the learning rate follows a plan. A junior engineer wrote the training, and you review it.

Epochs are counted from 0. The **plan** has four numbers: `base`, `warm`, `every` and `gamma`. All steps of epoch $E$ use one and the same rate:

- in the warm-up, when $E < \text{warm}$: $\quad r_E = \text{base} \cdot \frac{E + 1}{\text{warm}}$
- later, when $E \ge \text{warm}$: $\quad r_E = \text{base} \cdot \text{gamma}^{q}$, where $q$ is $\frac{E - \text{warm}}{\text{every}}$ rounded down.

With `warm` = 0 there is no warm-up. The class `Schedule` is right and stays as it is: it starts at epoch 0, `rate()` tells the rate of the epoch it stands at, and `step()` moves it to the next epoch.

This is what `train(X, y, w, size, epochs, sched)` **should** do. `sched` is a fresh `Schedule`. In each epoch $E$:

- Go through the days in the given order, `size` days at a time; the last batch holds what is left.
- For each batch of $m$ days (its own $m$) take the gradient of the mean squared error at the present $w$, make the step with the rate of this epoch, and note the rate used:

$$g = \frac{2}{m} \sum_{i} (x_i \cdot w - y_i) \, x_i \qquad w \leftarrow w - r_E \cdot g$$

Return the final `w` and the list of rates, one for each step made, in order. Do not change `X`, `y` or `w`.

**What people see.** On a toy set where all days fit in one batch, the result is only a little off. On the real data the training is over almost before it began: after a few epochs the weights stand still, far from good ones, and doubling the epochs changes nothing. When `warm` is 0 and `gamma` is 1, everything is right.

The program runs. **Find what is wrong and repair `train`.**
