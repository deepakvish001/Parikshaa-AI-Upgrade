Normalise every row of a batch using only its own numbers, in two ways.

For one row $x$ of `D` numbers:

$$\mu = \frac{1}{D}\sum_{j} x_j \qquad \sigma^2 = \frac{1}{D}\sum_{j} (x_j - \mu)^2$$

$$a_j = \text{gain}_j \cdot \frac{x_j - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_j$$

The second way does not take away the mean and has no shift:

$$b_j = \text{gain}_j \cdot \frac{x_j}{\sqrt{\frac{1}{D}\sum_{k} x_k^2 + \epsilon}}$$

The variance has divisor `D`, and the small $\epsilon$ (`eps`) is added **inside** the root.

**Write `level_rows(x, gain, shift, eps)`.** `x` is a float array of shape `(B, T, D)`: `B` sentences of `T` words. `gain` and `shift` have shape `(D,)`, the same for all rows. Return the two arrays `a` and `b`, each `(B, T, D)`. Do not change the inputs.
