A town plans its budget `x`, a row of `d` numbers. The cost to make small is

$$\frac{1}{2} x^\top Q x + q^\top x$$

There are `m` limits, $A x \le b$, and `p` exact rules, $E x = f$. The cost is a bowl, so it never bends down. `Q` need not be symmetric.

A solver hands in `K` proposals. A proposal is a row `x`, a price for each limit (`u`, `m` numbers) and a price for each exact rule (`v`, `p` numbers). The inspector measures four misses for each proposal:

- **rules**: the largest amount by which any limit or exact rule is broken, 0 if none is broken. An exact rule can be broken in both directions.
- **sign**: a limit's price must not be negative. The miss is the size of the most negative one, 0 if there is none. The price of an exact rule may have any sign.
- **slack**: a limit that is not used up must have price 0. The miss is the largest size of price times $(Ax - b)$ over the limits.
- **slope**: the largest size of an entry of the slope, with respect to `x`, of $\frac{1}{2} x^\top Q x + q^\top x + u^\top (Ax - b) + v^\top (Ex - f)$.

If all four are 0, then `x` is a best budget. A miss **fails** when it is above `0.0000001`.

The starter holds a finished inspector, but its answers are wrong. The town saw this:

- it stops with an error when there is no exact rule or no limit;
- a perfect proposal is never called `best`;
- a budget that spends too little on an exact rule passes the first check, and one with room under every limit gets a negative miss;
- a proposal is refused because an exact rule has a negative price;
- two limits with slack misses 2 and 3 are reported as 5;
- when `Q` is not symmetric, the slope miss is wrong even with no limits.

**Repair `inspect(Q, q, A, b, E, f, X, U, V)`.** The shapes are `(d, d)`, `(d,)`, `(m, d)`, `(m,)`, `(p, d)`, `(p,)`, `(K, d)`, `(K, m)` and `(K, p)`; `m` or `p` can be 0. Return `misses`, a float array of shape `(K, 4)` in the order above, and `first`, an integer array of shape `(K,)`: the position (0 to 3) of the first miss that fails, or 4 if none fails. Do not change the inputs.
