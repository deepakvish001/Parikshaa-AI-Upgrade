Work out the size of a dense network: its parameters, storage and work per batch.

`sizes` holds `L + 1` numbers $d_0, d_1, \ldots, d_L$: layer $k$ of `L` takes $d_{k-1}$ numbers and gives $d_k$. Its weights have shape $(d_{k-1}, d_k)$ and its bias, **if it has one**, $(d_k,)$. For a batch `X` of shape $(n, d_{k-1})$ the layer computes `X @ W + b`.

**Write `count_knobs(sizes, has_bias, bits, n)`.** `has_bias` is a list of `L` values, 1 or 0. **Return four things:**

1. the list of parameters of each layer;
2. the total number of parameters;
3. the **bytes** to store them: each takes `bits` bits, 8 bits are a byte, stored one after another with no gaps, only the end rounded **up**;
4. the **multiply-adds** for a batch of `n` rows: each multiplication of a weight by an input added to a sum counts one; adding a bias is not counted.

All four must be exact whole numbers.
