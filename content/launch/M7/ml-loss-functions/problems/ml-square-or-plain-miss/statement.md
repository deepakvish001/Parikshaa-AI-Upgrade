Compute a weighted squared or absolute error loss, with a chosen way of combining the rows.

**Write `miss_bill(target, guess, weight, kind, how)`.**

- `target`, `weight`: shape `(n,)`. `weight` holds $w_i$, how much each row matters.
- `guess`: shape `(n, 1)`, a column, straight from the model.
- `kind`: `square` or `plain`.
- `how`: `none`, `sum` or `mean`.

With the miss $e_i = \text{guess}_i - \text{target}_i$, a row costs $e_i^2$ for `square` and $|e_i|$ for `plain`, times $w_i$.

- `none`: return all `n` weighted costs
- `sum`: the weighted costs are added
- `mean`: that sum is divided by **the sum of the weights**, not by the number of rows

$$\text{mean} = \frac{\sum_i w_i \cdot \text{cost}_i}{\sum_i w_i}$$

**Return** a 1-D array of `n` numbers for `none`, and one number for `sum` and `mean`. If all weights are 0, the mean is `0.0`. Do not change the inputs.
