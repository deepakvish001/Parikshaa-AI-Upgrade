A batch is a table of `N` houses. Each of the `D` columns is one feature: rooms, area, rent. The columns have very different sizes, so each **column** is brought to one level, using the `N` rows of this batch.

For column $j$:

$$\mu_j = \frac{1}{N}\sum_{i} x_{ij} \qquad \sigma^2_j = \frac{1}{N}\sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma^2_j + \epsilon}} \qquad y_{ij} = \gamma_j \cdot z_{ij} + \beta_j$$

Here $\mu_j$ is the mean of the column and $\sigma^2_j$ its variance, with the divisor `N` (not `N - 1`). The small number $\epsilon$ (`eps`) is added **inside** the root. $\gamma_j$ and $\beta_j$ are two learned numbers of the column: they give it a new spread and a new centre.

**Write `level_columns(x, gamma, beta, eps)`.** `x` has shape `(N, D)` and holds **whole numbers** (dtype `int64`). `gamma` and `beta` are float arrays of shape `(D,)`. Return three float arrays: `y` of shape `(N, D)`, the means of shape `(D,)` and the variances of shape `(D,)`. A column with equal numbers, or a batch of one row, has variance 0; the same formulas hold. Do not change the inputs.
