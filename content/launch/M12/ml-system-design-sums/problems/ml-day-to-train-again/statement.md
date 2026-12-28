A cab app's fare model gets worse as it grows old, and every wrong fare costs money. Training a new model costs money too, and the price is not the same every day. Plan the next `n` days, numbered 0 to `n - 1`.

- A model of age $g$ days loses `loss[g]` rupees on every thousand rides. This was measured; it need **not** rise all the time.
- Day $d$ has `load[d]` thousand rides.
- On the morning of day $d$ you may train, for `price[d]` rupees. The new model serves from that same day, with age 0 on day $d$, 1 on the day after, and so on.
- The present model has age `start` on day 0.
- At most `limit` trainings are allowed. Two trainings must be at least `gap` days apart, and this also holds for the present model, which was trained `start` days before day 0.

$$\text{total} = \sum_{d} \text{load}_d \cdot \text{loss}[\text{age on day } d] + \sum_{d\ \text{with training}} \text{price}_d$$

**Write `training_days(loss, load, price, start, limit, gap)`.** The first three are 1-D integer arrays, and `loss` has `n + start` values. Return the smallest total and the list of training days in rising order. If several plans cost the same, take the one with the **fewest trainings**; if there are still several, compare their lists from the left and take the one with the smaller day at the first place where they differ.
