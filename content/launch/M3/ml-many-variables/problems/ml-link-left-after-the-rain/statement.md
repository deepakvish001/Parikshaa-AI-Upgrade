For every pair of columns, return the correlation that remains when all the other columns are held fixed.

`X` has `n` days and `d` columns. Standardise column $j$ with mean $m_j$ and standard deviation $s_j$ (divisor `n`):

$$u_{kj} = \frac{x_{kj} - m_j}{s_j}$$

A constant column becomes zeros. Build the `d` by `d` matrix

$$K = \frac{1}{n} U^\top U + \lambda I$$

with $U$ the values $u_{kj}$ and $\lambda > 0$ given. For two columns $i \ne j$, let $p = \{i, j\}$ and $r$ be all others. With blocks of $K$ ($K_{pr}$: rows $p$, columns $r$):

$$B = K_{pp} - K_{pr} K_{rr}^{-1} K_{rp}$$

The **link left** is

$$\frac{B_{12}}{\sqrt{B_{11} B_{22}}}$$

With `d` = 2, $B$ is $K$ itself.

**Write `links_left(X, lam)`.** `X` is a 2-D float array, a row per day and a column per quantity; `lam` is $\lambda$.

**Return the `d` by `d` array of links for all pairs, `1` on the diagonal.** Do not change the input.

There can be 250 columns (more than 31,000 pairs), so redoing this work per pair is too slow. The surrounding program reads the cases and prints the results.
