**Find the bug** in a hand-written loss and gradient that become `inf` or `nan` on some inputs.

**`loss_and_slopes(Z, u, y)` should** work like this. `Z` has shape `(m, K)`, the `K` class scores of `m` samples. `u` has shape `(m,)`, one sureness number each, and `y` holds the right class, from 0 to `K - 1`. For one sample (natural logs):

- $s = \log(1 + \exp(u))$.
- The chance of class $k$ is

$$p_k = \frac{\exp(s \, z_k)}{\sum_{j} \exp(s \, z_j)}$$

- The sample's loss is $-\log p_y$.

The batch loss $L$ is the **mean** over the `m` samples. With $e_k = p_k - 1$ for the right class and $e_k = p_k$ for others:

$$\frac{\partial L}{\partial z_k} = \frac{s \, e_k}{m} \qquad \frac{\partial L}{\partial u} = \frac{1}{m} \cdot \frac{\exp(u)}{1 + \exp(u)} \cdot \sum_{k} e_k \, z_k$$

Return $L$, the slopes for `Z` (shape `(m, K)`) and for `u` (shape `(m,)`). The formulas are right, and the answer must match their true value for **every** allowed input. Do not change the inputs.

**What people see.** For hundreds of steps the numbers match a slow exact check. Then one sample makes its batch loss `inf` or `nan`, and every weight becomes `nan`. A smaller learning rate only delays it. Cutting the scores off at a largest value removed the `nan`, but badly wrong samples then got too small a loss.

**Find what is wrong and repair `loss_and_slopes`.**
