Split a series of daily page counts into **habits** (runs of neighbouring days covering all days $0, \ldots, n-1$), each at least `stay` days long, with the smallest total cost.

A habit of days $s, \ldots, e-1$ costs

$$C(s, e) = \sum_{i=s}^{e-1} (x_i - \bar{x})^2$$

with $x_i$ the pages of day $i$ and $\bar{x}$ the mean of this habit's days. Each cut costs `price`; with $k$ habits:

$$\text{total} = \sum_{\text{habits}} C(s, e) + \text{price} \cdot (k - 1)$$

**Write `habit_starts(pages, price, stay)`.** `pages` is a 1-D array of whole numbers. **Return the first day of every habit** of the best plan, growing (the first is always 0), **and that total**.

**Ties.** Totals differing by less than `0.000001` are equal. Among equal plans take the one whose **last** habit starts earliest; if equal, look at the habit before it the same way, and so on. Do not change the input.
