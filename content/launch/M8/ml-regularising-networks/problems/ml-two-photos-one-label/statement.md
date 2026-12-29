Blend pairs of rows and compute the **mixup** loss of a linear classifier.

`x` holds a batch of rows of `d` numbers, `y` the class of each row (0 to `k - 1`). Row `i` is blended with row `perm[i]` of the original batch, with share $\lambda_i$ (`lam`) from 0 to 1:

$$\hat{x}_i = \lambda_i \cdot x_i + (1 - \lambda_i) \cdot x_{\text{perm}[i]}$$

The scores are $z_i = \hat{x}_i W + b$, and the chance of class $c$ is

$$p_{i,c} = \frac{\exp(z_{i,c})}{\sum_j \exp(z_{i,j})}$$

The loss of row `i` counts both classes:

$$L_i = -\lambda_i \cdot \log p_{i,y_i} - (1 - \lambda_i) \cdot \log p_{i,y_{\text{perm}[i]}}$$

$\log$ is natural. Scores can be **very large** (thousands and more), and the loss must still be exact.

**Write `blend_and_score(x, y, perm, lam, W, b)`.** `x` is `(n, d)`, `y`, `perm`, `lam` are `(n,)`, `W` `(d, k)`, `b` `(k,)`. Return the blended batch `(n, d)` and the losses `(n,)`. Do not change the inputs.
