In training, a layer levels every column with the mean and variance of the batch in front of it. In use there may be only **one** row, so no batch to average. For that day the layer keeps a **memory** while it trains: one mean $M_j$ and one variance $V_j$ for each of the `D` columns.

The memory starts with $M_j = 0$ and $V_j = 1$. After each batch, in the given order, it moves a share $m$ of the way to the new numbers, and the rest stays old:

$$M_j \leftarrow (1 - m) \cdot M_j + m \cdot \mu_j \qquad V_j \leftarrow (1 - m) \cdot V_j + m \cdot s^2_j$$

Here $\mu_j$ is the mean of column $j$ in this batch of $n$ rows, and $s^2_j$ is its **sample** variance:

$$s^2_j = \frac{1}{n - 1}\sum_{i} (x_{ij} - \mu_j)^2$$

After the last batch, each asked row $q$ is levelled with the memory alone: $(q_j - M_j) / \sqrt{V_j + \epsilon}$.

The program in the editor runs without an error, but a hand check found two strange things. With $m = 0.5$ the mean memory is right, yet the variance memory comes out too small. With $m = 0.1$ the mean memory is wrong too: it jumps to every new batch instead of moving slowly.

**Repair `remember_and_use(batches, asked, m, eps)`.** `batches` is a list of arrays of shape `(n, D)`; `n` can differ from batch to batch and is at least 2. `asked` has shape `(Q, D)`. Return the mean memory `(D,)`, the variance memory `(D,)` and the levelled rows `(Q, D)`. Do not change the inputs.
