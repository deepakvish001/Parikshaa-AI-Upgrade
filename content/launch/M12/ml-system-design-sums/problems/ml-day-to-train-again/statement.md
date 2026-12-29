A model loses money as it ages, and training costs money. Choose the training days among days 0 to `n - 1` that make the total cost smallest.

**Write `training_days(loss, load, price, start, limit, gap)`.** The first three are 1-D integer arrays.

- `loss[g]`: rupees lost per thousand rides by a model of age $g$ days; `loss` has `n + start` values and need **not** rise.
- `load[d]`: thousand rides on day $d$.
- `price[d]`: cost of training on the morning of day $d$. The new model serves that same day: age 0, 1 the next day, and so on.
- The present model has age `start` on day 0.
- At most `limit` trainings. Two trainings must be at least `gap` days apart; this also holds for the present model, trained `start` days before day 0.

$$\text{total} = \sum_{d} \text{load}_d \cdot \text{loss}[\text{age on day } d] + \sum_{d\ \text{with training}} \text{price}_d$$

**Return the smallest total and the list of training days in rising order.** Equal cost: take the plan with the **fewest trainings**; if still tied, compare the lists from the left and take the smaller day at the first difference.
