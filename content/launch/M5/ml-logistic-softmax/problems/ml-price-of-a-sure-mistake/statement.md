A laundry dries clothes on the roof, so it asks `m` weather models every morning whether it will rain. For day $i$ model $j$ gives a **score** $z_{ij}$, any number. It stands for this chance of rain:

$$p_{ij} = \frac{1}{1 + e^{-z_{ij}}}$$

In the evening everybody knows what happened. The **price** of a guess is minus the natural logarithm of the chance the model gave to **what really happened**: $-\log(p_{ij})$ on a rainy day and $-\log(1 - p_{ij})$ on a dry day. A sure and right guess costs almost nothing, a sure and wrong one costs a lot.

Rainy days matter more or less than dry ones, so a rainy day counts with the weight `rain` and a dry day with the weight `dry`. The result of model $j$ is the **weighted average** of its prices:

$$L_j = \frac{c_1 \cdot \text{price}_{1j} + \dots + c_n \cdot \text{price}_{nj}}{c_1 + \dots + c_n}$$

where $c_i$ is the weight of day $i$. If all these weights add up to 0, the result is 0 for every model.

**Write `guess_prices(z, rained, rain, dry)`.** `z` has shape `(n, m)`: one row for each day, one column for each model. `rained` has shape `(n,)` and holds 1 for a rainy day and 0 for a dry one. `rain` and `dry` are floats. Return the results, shape `(m,)`. Scores can be very far from 0, and every result is still finite. Do not change the inputs.

The program around your function reads the cases and prints the results.
