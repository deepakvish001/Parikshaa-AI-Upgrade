Bird calls are points in a feature space. One species may form a ring **around** the other, so no straight line and no pair of centres can part them. We split them by who is similar to whom.

For calls $x_i$ and $x_j$ the similarity is

$$w_{ij} = \exp\left(-\frac{\|x_i - x_j\|^2}{2 \cdot \text{width}^2}\right), \quad w_{ii} = 0$$

The total similarity of a call is $d_i = \sum_j w_{ij}$. From these build the symmetric matrix $L$, where $I$ is the identity matrix:

$$L_{ij} = I_{ij} - \frac{w_{ij}}{\sqrt{d_i d_j}}$$

Let $\lambda$ be the **second smallest** eigenvalue of $L$ and $v$ its eigenvector. Calls with $v_i$ of the same sign form one group. The group of call `0` gets label `0`, the other one label `1`.

The **price** of the split compares what was cut with what each group holds:

$$\text{price} = \frac{\text{cut}}{\text{vol}_0} + \frac{\text{cut}}{\text{vol}_1}$$

Here $\text{cut}$ is the sum of $w_{ij}$ over all pairs with $i$ in group 0 and $j$ in group 1, and $\text{vol}_g$ is the sum of $d_i$ over group $g$.

**Write `split_calls(X, width)`.** `X` is a float array of shape `(n, d)`. Return the integer labels, $\lambda$ and the price. Do not change `X`.

The program around your function reads the cases and prints the results.
