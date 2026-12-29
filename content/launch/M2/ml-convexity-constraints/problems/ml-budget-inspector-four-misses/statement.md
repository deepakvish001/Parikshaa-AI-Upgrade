Repair `inspect(Q, q, A, b, E, f, X, U, V)` so that it measures the four KKT misses of each proposal correctly.

We minimise the cost

$$\frac{1}{2} x^\top Q x + q^\top x$$

with `m` limits $A x \le b$ and `p` exact rules $E x = f$. `Q` need not be symmetric. Each of `K` proposals is a row `x`, a price per limit (`u`, `m` numbers) and a price per exact rule (`v`, `p` numbers). Its four misses:

- **rules**: the largest amount any limit or exact rule is broken (exact rules in either direction), 0 if none.
- **sign**: the size of the most negative limit price, 0 if none. Exact rule prices may have any sign.
- **slack**: a limit not used up must have price 0; the miss is the largest size of price times $(Ax - b)$ over the limits.
- **slope**: the largest size of an entry of the slope in `x` of $\frac{1}{2} x^\top Q x + q^\top x + u^\top (Ax - b) + v^\top (Ex - f)$.

If all four are 0, `x` is best. A miss **fails** when above `0.0000001`.

The starter's bugs: it errors with no exact rule or no limit; a perfect proposal is never `best`; spending too little on an exact rule passes, and room under every limit gives a negative miss; a negative exact price is refused; slack misses 2 and 3 are reported as 5; the slope miss is wrong when `Q` is not symmetric, even with no limits.

**Repair `inspect(Q, q, A, b, E, f, X, U, V)`.** Shapes: `(d, d)`, `(d,)`, `(m, d)`, `(m,)`, `(p, d)`, `(p,)`, `(K, d)`, `(K, m)`, `(K, p)`; `m` or `p` can be 0.

**Return `misses`, a float array of shape `(K, 4)` in the order above, and `first`, an integer array of shape `(K,)`:** the position (0 to 3) of the first failing miss, or 4 if none. Do not change the inputs.
