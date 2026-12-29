Turn a random matrix into orthogonal starting weights, and measure how much they stretch a vector.

`A` has `m` rows and `n` columns. Its **short side** gives vectors $a_1, \dots, a_k$, $k = \min(m, n)$: the **columns** when $m \ge n$, the **rows** when $m < n$. From them comes a list $q_1, \dots, q_k$ fixed by three rules:

- every $q_i$ has length 1, and any two are at right angles;
- $q_i$ is a weighted sum of $a_1, \dots, a_i$ only, so $q_1$ lies along $a_1$;
- the dot product $q_i \cdot a_i$ is **positive**.

Exactly one list keeps all three. $W$ has the shape of `A`; its columns (when $m \ge n$) or rows (when $m < n$) are $g\,q_1, \dots, g\,q_k$ in order, with $g$ the `gain`.

For a vector $x$ with `n` numbers:

$$\text{stretch} = \frac{\|W x\|}{\|x\|}$$

where $\|x\|$ is the root of the sum of squares. When $x$ is all zeros, the stretch is `0`.

**Write `turn_only(A, gain, x)`.** `A` is a float array of shape `(m, n)` and `x` has shape `(n,)`. Return `W` and the stretch. Do not change the inputs.
