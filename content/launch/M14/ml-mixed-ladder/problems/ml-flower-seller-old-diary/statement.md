For each day, predict sales as a softmax-weighted mix of earlier days' sales, with older days penalised.

**Write `old_days_mix(notes, sales, prices)`.** `notes` `(n, d)`: each day's note $x_i$. `sales` `(n, c)`: sales $v_i$. `prices` `(h,)`: one per helper. For day $i$ and an **earlier** day $j < i$:

$$s_{ij} = x_i \cdot x_j - \text{price} \cdot (i - j)$$

The weights of day $i$ add up to 1:

$$w_{ij} = \frac{\exp(s_{ij})}{\sum_{k < i} \exp(s_{ik})}$$

The answer for day $i$ is $\sum_{j < i} w_{ij} v_j$. Today's own page is not used. The first day has no earlier page: all zeros.

**Return an array `(h, n, c)`**: for every price, the answers of all days. Points can be in the thousands. Do not change the inputs.
