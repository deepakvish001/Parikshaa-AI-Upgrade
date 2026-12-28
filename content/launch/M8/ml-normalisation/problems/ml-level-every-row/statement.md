A sentence reaches a network as a table: one row of `D` numbers for each word. Some rows are loud (large numbers) and some are quiet. Before the next layer, every row is brought to one level, **using only its own numbers**. There are two common ways.

For one row $x$ with `D` numbers:

$$\mu = \frac{1}{D}\sum_{j} x_j \qquad \sigma^2 = \frac{1}{D}\sum_{j} (x_j - \mu)^2$$

$$a_j = \text{gain}_j \cdot \frac{x_j - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_j$$

The second way is cheaper. It does not take the mean away and has no shift:

$$b_j = \text{gain}_j \cdot \frac{x_j}{\sqrt{\frac{1}{D}\sum_{k} x_k^2 + \epsilon}}$$

Here $\mu$ is the mean of the row, $\sigma^2$ its variance (the divisor is `D`), and $\epsilon$ is a small number `eps` that is added **inside** the root.

**Write `level_rows(x, gain, shift, eps)`.** `x` is a float array of shape `(B, T, D)`: `B` sentences of `T` words. `gain` and `shift` have shape `(D,)` and are the same for all rows. Return the two arrays `a` and `b`, each of shape `(B, T, D)`. Do not change the inputs.
