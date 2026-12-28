A film club keeps a table $V$: one row per member, one column per film, and each value says how many times that member watched that film. The club believes in a few hidden **tastes**, such as comedy or horror. It wants two smaller tables:

- $W$, of shape `(m, k)`: how much of each taste a member has.
- $H$, of shape `(k, n)`: how much of each taste a film has.

Their product $W H$ should be close to $V$. No value may be negative, so tastes only add up and never cancel. The club starts from given tables and repeats one round `steps` times. A round has two parts, **in this order**:

$$H \leftarrow H \odot \frac{W^\top V}{W^\top W H + \text{eps}}$$

$$W \leftarrow W \odot \frac{V H^\top}{W H H^\top + \text{eps}}$$

The second part uses the **new** $H$ of the same round. Here $\odot$ and the fraction work entry by entry, $W^\top$ is $W$ with rows and columns swapped, and `eps` is a small number added to every entry below the line.

**Write `split_tastes(V, W0, H0, steps, eps)`.** `V` is an integer array of shape `(m, n)`; `W0` and `H0` are float arrays. Return `W`, `H` and the error after the last round,

$$\text{error} = \sqrt{\sum_{i,j} (V_{ij} - (WH)_{ij})^2}$$

With `steps = 0` return the starting tables and their error. Do not change the inputs: the program checks this.
