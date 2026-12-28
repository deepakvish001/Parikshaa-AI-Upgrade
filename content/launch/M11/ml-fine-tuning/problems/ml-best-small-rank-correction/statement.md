A help desk keeps the matrix `W0` of a linear layer frozen and may add only a small fix $\Delta$ of rank at most $r$, because such a fix is cheap to store. Before training it for hours, the team wants to know how good **any** fix of that size could be on their data.

- `X` has shape `(n, p)`: one input in each row.
- `Y` has shape `(n, q)`: the wanted output of each input.
- `W0` has shape `(p, q)`, and so has the fix $\Delta$. The layer gives $X (W0 + \Delta)$.

For a rank $r$ the least loss is

$$E(r) = \min_{\text{rank}(\Delta) \le r} \ \frac{1}{n q} \, \| X (W0 + \Delta) - Y \|^2$$

Here $\|M\|^2$ is the sum of the squares of all numbers of $M$. The minimum is over all real matrices $\Delta$ of shape `(p, q)` whose rank is at most $r$.

**Write `least_losses(X, Y, W0, ranks)`.** `ranks` is a list of whole numbers; return $E(r)$ for each of them, in the same order. Rank 0 allows only the zero fix. A rank larger than `p` or `q` puts no limit on the fix.

The columns of `X` need not be independent, and there may be fewer inputs than columns. The best fix is then not unique, but the least loss is. Do not change the inputs.
