In a pottery class a model guesses the height of each finished pot. A **loss** turns its misses into numbers, so that we can say how bad the guesses are. With the miss $e_i = \text{guess}_i - \text{target}_i$, a row costs

- `square`: $e_i^2$
- `plain`: $|e_i|$

Every row also has a **weight** $w_i$: how much that pot matters. The cost of row $i$ is its square or plain miss times $w_i$. Then the rows are put together in one of three ways:

- `none`: nothing is put together, all `n` weighted costs are returned
- `sum`: the weighted costs are added
- `mean`: that sum is divided by **the sum of the weights**, not by the number of rows

$$\text{mean} = \frac{\sum_i w_i \cdot \text{cost}_i}{\sum_i w_i}$$

**Write `miss_bill(target, guess, weight, kind, how)`.** `target` and `weight` have the shape `(n,)`, but `guess` comes straight from the model as a column of shape `(n, 1)`. `kind` and `how` are the words above. Return a 1-D array of `n` numbers for `none`, and one number for `sum` and `mean`. If all weights are 0, the mean is `0.0`. Do not change the inputs.

The program around your function reads the cases and prints the results.
