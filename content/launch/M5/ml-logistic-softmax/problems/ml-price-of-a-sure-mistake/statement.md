Score `m` rain-forecasting models with a weighted log loss, worked out from their raw scores.

For day $i$ model $j$ gives a **score** $z_{ij}$, any number, standing for this chance of rain:

$$p_{ij} = \frac{1}{1 + e^{-z_{ij}}}$$

The **price** of a guess is minus the natural logarithm of the chance given to **what really happened**: $-\log(p_{ij})$ on a rainy day and $-\log(1 - p_{ij})$ on a dry day.

A rainy day counts with the weight `rain` and a dry day with `dry`. The result of model $j$ is the **weighted average** of its prices:

$$L_j = \frac{c_1 \cdot \text{price}_{1j} + \dots + c_n \cdot \text{price}_{nj}}{c_1 + \dots + c_n}$$

where $c_i$ is the weight of day $i$. If all these weights add up to 0, the result is 0 for every model.

**Write `guess_prices(z, rained, rain, dry)`.** `z` has shape `(n, m)`: a row per day, a column per model. `rained` has shape `(n,)` with 1 for a rainy day and 0 for a dry one. `rain` and `dry` are floats. **Return the results**, shape `(m,)`. Scores can be very far from 0, and every result is still finite. Do not change the inputs.
