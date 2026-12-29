Split points into two groups by who is similar to whom, so that even a ring around another ring can be separated.

For calls $x_i$, $x_j$:

$$w_{ij} = \exp\left(-\frac{\|x_i - x_j\|^2}{2 \cdot \text{width}^2}\right), \quad w_{ii} = 0$$

With $d_i = \sum_j w_{ij}$ and $I$ the identity:

$$L_{ij} = I_{ij} - \frac{w_{ij}}{\sqrt{d_i d_j}}$$

Let $\lambda$ be the **second smallest** eigenvalue of $L$ and $v$ its eigenvector. Calls with $v_i$ of the same sign form one group. Call `0`'s group gets label `0`, the other `1`.

$$\text{price} = \frac{\text{cut}}{\text{vol}_0} + \frac{\text{cut}}{\text{vol}_1}$$

$\text{cut}$ is the sum of $w_{ij}$ over pairs with $i$ in group 0 and $j$ in group 1, and $\text{vol}_g$ the sum of $d_i$ over group $g$.

**Write `split_calls(X, width)`.** `X` is a float array of shape `(n, d)`. **Return the integer labels, $\lambda$ and the price.** Do not change `X`.
