A weather station notes `d` readings every morning. The team describes a normal morning with a centre $\mu$ (one number for each reading) and a **spread table** $S$ of shape `(d, d)`: $S_{ii}$ says how much reading $i$ varies, and $S_{ij}$ says how readings $i$ and $j$ vary together. $S$ is symmetric and positive definite, so it has an inverse and its determinant $|S|$ is above 0.

For `n` mornings $x_1, \dots, x_n$ the **fit** is the average log of the bell-shaped density (log is the natural one):

$$F(S) = -\frac{1}{2}\left( d \log(2\pi) + \log |S| + \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^\top S^{-1} (x_i - \mu) \right)$$

A larger $F$ means that the table describes the mornings better. To improve $S$ we need the slope of $F$ for each of its cells.

**Write `fit_and_slope(X, mu, S)`.** `X` is a float array of shape `(n, d)`, `mu` has shape `(d,)` and `S` has shape `(d, d)`. Return two things:

- the number $F(S)$;
- an array `G` of shape `(d, d)` with $G_{ij} = \partial F / \partial S_{ij}$. Here all `d * d` cells count as separate variables: when $S_{ij}$ moves, $S_{ji}$ stays where it is.

The centre is the given `mu`, not the average of the rows. The diagonal cells of `S` can be as small as 0.000001 or as large as 100000, with `d` up to 100, and the answer must still be right. Do not change the inputs.
