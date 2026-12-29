Factorise a member-by-film watch table $V$ into two non-negative tables: $W$ `(m, k)` (tastes of members) and $H$ `(k, n)` (tastes of films), so that $W H$ is close to $V$.

From given tables repeat `steps` rounds, two parts **in this order**:

$$H \leftarrow H \odot \frac{W^\top V}{W^\top W H + \text{eps}}$$

$$W \leftarrow W \odot \frac{V H^\top}{W H H^\top + \text{eps}}$$

The second uses the **new** $H$ of the same round. $\odot$ and the fraction work entry by entry, $W^\top$ is the transpose, and `eps` is added to every entry below the line.

**Write `split_tastes(V, W0, H0, steps, eps)`.** `V` is an integer array of shape `(m, n)`; `W0`, `H0` float arrays. **Return `W`, `H` and the error** after the last round,

$$\text{error} = \sqrt{\sum_{i,j} (V_{ij} - (WH)_{ij})^2}$$

With `steps = 0` return the starting tables and their error. Do not change the inputs: the program checks this.
