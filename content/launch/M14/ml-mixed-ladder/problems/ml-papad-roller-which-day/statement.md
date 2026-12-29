Decide whether the mean of a daily series changed once, and on which day.

**Write `roller_change(x, least, price)`.** `x` is a 1-D float array of `n` days.

- **Nothing changed:** one mean; cost = sum of squared gaps to it.
- **Changed on day $k$:** days 1 to $k - 1$ have their own mean, days $k$ to $n$ theirs; cost = sum of squared gaps to each part's mean, **plus `price`**. Both parts need at least `least` days.

**Return `day, before, after`:**

- if the cheapest change costs **less** than nothing changed: its day $k$ (from 1) and the two means;
- else, or if no day leaves enough on both sides: day `0` and the mean of all days twice.

Costs differing by at most `0.000001` are equal. Among equal changes take the **earliest** day; if a change only equals nothing changed, nothing changed. Do not change the inputs.
