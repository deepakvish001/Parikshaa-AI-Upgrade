A lab has only a few photos of cricket shots. To get more out of them, it lays two photos over each other and asks the model for both shots, each to its share. This is **mixup**.

`x` holds a batch: one photo per row, as `d` numbers. `y` holds the class of each row, from 0 to `k - 1`. `perm` names a partner for each row: row `i` is blended with row `perm[i]` of the original batch. `lam` holds one share $\lambda_i$ from 0 to 1 for each row.

$$\hat{x}_i = \lambda_i \cdot x_i + (1 - \lambda_i) \cdot x_{\text{perm}[i]}$$

The model is linear. The row of `k` scores of a blended photo is $z_i = \hat{x}_i W + b$. The chance it gives to class $c$ is

$$p_{i,c} = \frac{\exp(z_{i,c})}{\sum_j \exp(z_{i,j})}$$

The loss of row `i` counts both classes, each with its share:

$$L_i = -\lambda_i \cdot \log p_{i,y_i} - (1 - \lambda_i) \cdot \log p_{i,y_{\text{perm}[i]}}$$

Here $\log$ is the natural logarithm. Scores can be **very large**, in the thousands and more, and the loss must still be exact.

**Write `blend_and_score(x, y, perm, lam, W, b)`.** `x` has shape `(n, d)`, `y`, `perm` and `lam` have shape `(n,)`, `W` has shape `(d, k)` and `b` has shape `(k,)`. Return the blended batch of shape `(n, d)` and the losses of shape `(n,)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
