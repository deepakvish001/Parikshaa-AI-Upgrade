Compare the denoising score matching loss of a model with that of the best possible score, per noise level.

**Write `arrow_lesson(photos, sigmas, pick, level, E, S)`.** `photos` `(m, d)`, `sigmas` `(L,)`, `pick` and `level` `(b,)`, `E` (noise) and `S` (model's arrows) `(b, d)`. Row `i` uses photo `pick[i]` and `sigmas[level[i]]`, both from 0:

$$y = p + \sigma e$$

The lesson is $\nabla_y \log N(y;\ p, \sigma^2)$, where $N(y; p, \sigma^2)$ is the Gaussian density around photo $p$ with variance $\sigma^2$ in every direction. The row's loss is

$$\sigma^2 \, \| s - \nabla_y \log N(y;\ p, \sigma^2) \|^2$$

The model does not know $p$. The **best arrow** is

$$\nabla_y \log \frac{1}{m} \sum_{j=1}^{m} N(y;\ p_j, \sigma^2)$$

**Return two arrays:**

- `table` `(L, 2)`: per level, the average loss of its rows with the model's arrows, and with the best arrows; `0, 0` for a level without rows.
- `clean` `(b, d)`: the clean photo guess: the formula that gives the average clean photo given $y$ from the best arrow, applied to the model's $s$.

Some noise numbers are very large. Do not change the inputs.
