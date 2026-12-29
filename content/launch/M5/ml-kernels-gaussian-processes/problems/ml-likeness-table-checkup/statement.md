Check whether a likeness table `K`, where `K[i][j]` says how alike stations `i` and `j` are, could be a table of dot products: `K[i][j]` $= \phi_i \cdot \phi_j$ for some vectors $\phi_1, \ldots, \phi_n$. That holds exactly when:

- the table is symmetric, $K = K^\top$;
- $w^\top K w \ge 0$ for every vector $w$, which means its smallest eigenvalue $\lambda_{\min}$ is not negative.

An eigenvalue is a number $\lambda$ with $K v = \lambda v$ for some vector $v$ that is not zero. The tables are rounded, so both checks have a tolerance `tol`.

**Write `check_table(K, tol)`.** `K` is an `(n, n)` float array. **Return a word and a number:**

1. Let the gap be the largest $|K_{ij} - K_{ji}|$. If the gap is **more** than `tol`, return `"uneven"` and the gap.
2. Otherwise even out what is left: $S = (K + K^\top) / 2$. Let $\lambda_{\min}$ be the smallest eigenvalue of $S$. If $\lambda_{\min} < -tol$, return `"negative"` and $\lambda_{\min}$.
3. Otherwise return `"valid"` and $\lambda_{\min}$.

Do not change `K`.
