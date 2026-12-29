Compute the gradients of a batch normalisation layer by hand.

For $N$ rows and $D$ columns, column by column:

$$\mu_j = \frac{1}{N} \sum_{i} x_{ij} \qquad \sigma_j^2 = \frac{1}{N} \sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma_j^2 + eps}} \qquad y_{ij} = \gamma_j z_{ij} + \beta_j$$

The rest of the network turns $y$ into the loss $E$ and hands you `grad_y`, holding $\frac{\partial E}{\partial y_{ij}}$.

When one $x_{ij}$ moves, $\mu_j$ and $\sigma_j^2$ move too, and with them **all** rows of column $j$. The gradient of $x_{ij}$ must count every way it changes the loss.

**Write `blame(x, gamma, beta, eps, grad_y)`.** `x` and `grad_y` have shape $(N, D)$, `gamma` and `beta` length $D$. Return:

- $\frac{\partial E}{\partial x}$, shape $(N, D)$;
- $\frac{\partial E}{\partial \gamma}$, length $D$;
- $\frac{\partial E}{\partial \beta}$, length $D$.

$E$ is the loss of the whole batch: take sums over the rows, do not divide by $N$ again. Do not change the inputs. A batch can hold twenty thousand rows, so there is no room for a table of every row against every row.
