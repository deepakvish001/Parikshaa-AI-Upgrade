People send likeness tables to a weather office: entry `K[i][j]` says how alike the stations `i` and `j` are. Some came from a good rule, some from a home-made one. A table is **usable** when it could be a table of dot products: `K[i][j]` $= \phi_i \cdot \phi_j$ for some vectors $\phi_1, \ldots, \phi_n$. That holds exactly when two things are true:

- the table is symmetric, $K = K^\top$;
- $w^\top K w \ge 0$ for every vector $w$, which means that its smallest eigenvalue $\lambda_{\min}$ is not negative.

An eigenvalue is a number $\lambda$ with $K v = \lambda v$ for some vector $v$ that is not zero. The tables are rounded, so both checks have a tolerance `tol`.

**Write `check_table(K, tol)`.** `K` is an `(n, n)` float array. Return a word and a number, by these steps:

1. Let the gap be the largest $|K_{ij} - K_{ji}|$. If the gap is **more** than `tol`, return `"uneven"` and the gap.
2. Otherwise even out what is left: $S = (K + K^\top) / 2$. Let $\lambda_{\min}$ be the smallest eigenvalue of $S$. If $\lambda_{\min} < -tol$, return `"negative"` and $\lambda_{\min}$.
3. Otherwise return `"valid"` and $\lambda_{\min}$.

Do not change `K`. The program around your function reads the cases and prints the results.
