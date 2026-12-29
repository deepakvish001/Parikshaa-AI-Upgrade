Compute the Huber loss (square for small misses, straight line for large ones) and its slopes.

**Write `bending_bill(guess, target, limit)`.** All three are float arrays of shape `(n,)`.

- The miss is $e_i = \text{guess}_i - \text{target}_i$.
- `limit` gives every item its own $d_i$, where the curve turns into a line.

If $|e_i| \le d_i$ the cost is

$$\frac{e_i^2}{2}$$

and if $|e_i| > d_i$ it is

$$d_i \cdot \left(|e_i| - \frac{d_i}{2}\right)$$

The batch loss is the plain mean of the `n` costs.

**Return** the mean loss, and an array of shape `(n,)` with the **slope** of that mean for every guess. The slope says how fast the mean loss grows when this one guess grows a little:

$$\text{slope}_i = \frac{\partial\,\text{mean}}{\partial\,\text{guess}_i}$$

Do not change the inputs.
