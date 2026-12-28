A layer levels each column of a batch with the batch's own numbers. For $N$ rows and $D$ columns, column by column:

$$\mu_j = \frac{1}{N} \sum_{i} x_{ij} \qquad \sigma_j^2 = \frac{1}{N} \sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma_j^2 + eps}} \qquad y_{ij} = \gamma_j z_{ij} + \beta_j$$

The rest of the network turns $y$ into one number, the loss $E$, and hands you `grad_y`, with $\frac{\partial E}{\partial y_{ij}}$ at row $i$ and column $j$. Now send the blame back through this layer.

Take care: when one $x_{ij}$ moves, $\mu_j$ and $\sigma_j^2$ move too, and with them **all** rows of column $j$. The gradient of $x_{ij}$ must count every way in which it changes the loss.

**Write `blame(x, gamma, beta, eps, grad_y)`.** `x` and `grad_y` have shape $(N, D)$, `gamma` and `beta` have length $D$. Return three arrays:

- $\frac{\partial E}{\partial x}$ with shape $(N, D)$;
- $\frac{\partial E}{\partial \gamma}$ with length $D$;
- $\frac{\partial E}{\partial \beta}$ with length $D$.

$E$ is the loss of the whole batch: take sums over the rows, do not divide by $N$ once more. Do not change the inputs. A batch can hold twenty thousand rows, so there is no room for a table of every row against every row.

The program around your function reads the cases and prints the results.
