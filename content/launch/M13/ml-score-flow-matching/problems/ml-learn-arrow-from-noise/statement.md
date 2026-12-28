A studio restores old photos. It has `m` clean photos of `d` numbers each. To train a model it spoils them: row $i$ of a batch takes clean photo $p$, a noise level $\sigma$ from a list, and noise $e$, and makes

$$y = p + \sigma e$$

The model sees $y$ and $\sigma$ and answers with an **arrow** $s$ of `d` numbers: the direction in which clean photos become more likely. The lesson for this row is the gradient of $\log N(y;\ p, \sigma^2)$ by $y$, where $N(y; p, \sigma^2)$ is the Gaussian density around the photo $p$ with variance $\sigma^2$ in every direction. The loss of the row is

$$\sigma^2 \, \| s - \nabla_y \log N(y;\ p, \sigma^2) \|^2$$

The model never sees which photo was taken. The **best arrow** it could give is the gradient by $y$ of the log of the whole spoilt collection:

$$\nabla_y \log \frac{1}{m} \sum_{j=1}^{m} N(y;\ p_j, \sigma^2)$$

**Write `arrow_lesson(photos, sigmas, pick, level, E, S)`.** `photos` has shape `(m, d)` and `sigmas` shape `(L,)`. `pick` and `level` have shape `(b,)`: row `i` uses photo `pick[i]` and noise `sigmas[level[i]]`, both counted from 0. `E` is the noise and `S` holds the model's arrows, both of shape `(b, d)`. Return two arrays:

- `table`, shape `(L, 2)`: for each level the average loss of its rows with the model's arrows, and with the best arrows. A level without rows gets `0` and `0`.
- `clean`, shape `(b, d)`: the model's guess of the clean photo. If $s$ were the best arrow, this would be the average clean photo given $y$; use the same formula with the model's $s$.

Some noise numbers are very large. Do not change the inputs.
