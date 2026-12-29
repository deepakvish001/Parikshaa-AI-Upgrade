Normalise every column of a batch with its own mean and variance, then rescale it.

For column $j$, using the `N` rows:

$$\mu_j = \frac{1}{N}\sum_{i} x_{ij} \qquad \sigma^2_j = \frac{1}{N}\sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma^2_j + \epsilon}} \qquad y_{ij} = \gamma_j \cdot z_{ij} + \beta_j$$

The variance has divisor `N` (not `N - 1`). The small $\epsilon$ (`eps`) is added **inside** the root. $\gamma_j$ and $\beta_j$ are learned numbers of the column.

**Write `level_columns(x, gamma, beta, eps)`.** `x` has shape `(N, D)` and holds **whole numbers** (dtype `int64`). `gamma` and `beta` are float arrays of shape `(D,)`.

**Return** three float arrays: `y` `(N, D)`, the means `(D,)` and the variances `(D,)`. A column with equal numbers, or a batch of one row, has variance 0; the same formulas hold. Do not change the inputs.
