A hostel in Indore has a front door and a mess door. Each door measures `d` numbers for a person who passes. The **same** layer reads both doors, and its outputs should be close when it is the same person.

Row `i` of `A` is what the front door measured and row `i` of `B` what the mess door measured. Both have the shape `(n, d)`. The layer has the weights `W` of shape `(d, m)` and the bias `b` of shape `(m,)`:

$$U = \tanh(A W + b), \quad V = \tanh(B W + b)$$

The number $q_i$ is the squared distance between the two outputs of pair $i$, that is, the sum of $(U_{ij} - V_{ij})^2$ over the `m` outputs. Each pair has a pull $s_i$ in the array `pull` of shape `(n,)`: it is positive for the same person, negative for two different people, and its size says how much the pair matters. The loss is

$$L = \frac{1}{n} \sum_{i=1}^{n} s_i \cdot q_i$$

The slope of $\tanh(z)$ is $1 - \tanh(z)^2$.

**Write `shared_step(A, B, W, b, pull)`.** Return the loss $L$, the gradient `dW` of shape `(d, m)` and the gradient `db` of shape `(m,)`. Each entry says how fast $L$ grows when that one entry of `W` or `b` grows. Do not change the inputs.

The program around your function reads the cases and prints the results.
