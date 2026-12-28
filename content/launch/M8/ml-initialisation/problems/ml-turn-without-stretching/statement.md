A signal goes through many layers. If each layer stretches some directions and squeezes others, the signal is soon ruined. So we want starting weights whose directions stand at right angles and all have the same length.

You get a raw matrix `A` of random numbers with `m` rows and `n` columns. Its **short side** gives a list of vectors $a_1, a_2, \dots, a_k$ with $k = \min(m, n)$: the **columns** of `A` when $m \ge n$, the **rows** of `A` when $m < n$. From them comes a new list $q_1, \dots, q_k$, which is fixed by three rules:

- every $q_i$ has length 1, and any two of them are at right angles;
- $q_i$ is a mix (a weighted sum) of $a_1, \dots, a_i$ only, so $q_1$ lies along $a_1$;
- the dot product $q_i \cdot a_i$ is **positive**.

Exactly one list keeps all three rules. The weight matrix $W$ has the shape of `A`. Its columns (when $m \ge n$) or its rows (when $m < n$) are $g\,q_1, \dots, g\,q_k$, in the same order, where $g$ is the `gain`.

Then test the matrix on one vector $x$ with `n` numbers:

$$\text{stretch} = \frac{\|W x\|}{\|x\|}$$

Here $\|x\|$ is the root of the sum of squares. When $x$ is all zeros, the stretch is `0`.

**Write `turn_only(A, gain, x)`.** `A` is a float array of shape `(m, n)` and `x` has shape `(n,)`. Return `W` and the stretch. Do not change the inputs.
