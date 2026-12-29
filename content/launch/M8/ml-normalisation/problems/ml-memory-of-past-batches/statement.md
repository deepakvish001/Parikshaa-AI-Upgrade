**Find the mistakes** in the code that keeps batch normalisation's running statistics.

The memory of each of the `D` columns starts at mean $M_j = 0$ and variance $V_j = 1$. After each batch, in order, it moves a share $m$ to the new numbers:

$$M_j \leftarrow (1 - m) \cdot M_j + m \cdot \mu_j \qquad V_j \leftarrow (1 - m) \cdot V_j + m \cdot s^2_j$$

$\mu_j$ is the mean of column $j$ in this batch of $n$ rows, and $s^2_j$ its **sample** variance:

$$s^2_j = \frac{1}{n - 1}\sum_{i} (x_{ij} - \mu_j)^2$$

After the last batch, each asked row $q$ is normalised with the memory alone: $(q_j - M_j) / \sqrt{V_j + \epsilon}$.

The program runs without an error, but a hand check found: with $m = 0.5$ the mean memory is right, but the variance memory is too small. With $m = 0.1$ the mean memory is wrong too: it jumps to every new batch instead of moving slowly.

**Repair `remember_and_use(batches, asked, m, eps)`.** `batches` is a list of `(n, D)` arrays; $n$ can differ and is at least 2. `asked` is `(Q, D)`. Return the mean memory `(D,)`, the variance memory `(D,)` and the normalised rows `(Q, D)`. Do not change the inputs.
