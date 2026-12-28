On wet days a shop sells more umbrellas, and on wet days trains run late. So umbrella sales and train delays rise together, though neither causes the other. Once the rain is **held fixed**, that link should vanish. A city office has `d` such columns over `n` days and asks this for every pair: how strong is the link that stays when all the **other** columns are held fixed?

First, bring the columns to one scale. For column $j$ with mean $m_j$ and standard deviation $s_j$ (divisor `n`), use

$$u_{kj} = \frac{x_{kj} - m_j}{s_j}$$

A column whose values are all equal becomes a column of zeros. Then build the `d` by `d` matrix

$$K = \frac{1}{n} U^\top U + \lambda I$$

Here $U$ holds the values $u_{kj}$, $I$ is the identity matrix, and $\lambda > 0$ is a small given number. It keeps everything below possible, even with fewer days than columns.

Now take two different columns $i$ and $j$. Let $p = \{i, j\}$, and let $r$ be all the other columns. Cut four blocks from $K$: for example, $K_{pr}$ has the rows of $p$ and the columns of $r$. What is left of the pair when the others are held fixed is the 2 by 2 matrix

$$B = K_{pp} - K_{pr} K_{rr}^{-1} K_{rp}$$

and the **link left** between $i$ and $j$ is

$$\frac{B_{12}}{\sqrt{B_{11} B_{22}}}$$

With `d` = 2 there are no other columns, and $B$ is $K$ itself.

**Write `links_left(X, lam)`.** `X` is a 2-D float array with a row a day and a column a quantity, and `lam` is $\lambda$. Return the `d` by `d` array of the links left for all pairs, with `1` on the diagonal. Do not change the input.

There can be 250 columns, which is more than 31,000 pairs. Doing the work above anew for every pair is too slow.

The program around your function reads the cases and prints the results.
