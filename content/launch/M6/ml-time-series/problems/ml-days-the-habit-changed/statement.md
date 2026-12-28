Meera writes down how many pages she reads each day. For weeks the number stays around one value, then something happens (exams, a new library card) and it stays around another. She wants to know on which days her habit changed, and does not want every lazy Sunday to count as a change.

Cut the days $0, \ldots, n-1$ into **habits**: pieces of neighbouring days that together cover all days. Every habit has at least `stay` days. A habit of the days $s, \ldots, e-1$ costs

$$C(s, e) = \sum_{i=s}^{e-1} (x_i - \bar{x})^2$$

where $x_i$ is the number of pages of day $i$ and $\bar{x}$ is the mean of this habit's own days. Every cut between two habits costs `price` more. With $k$ habits there are $k - 1$ cuts:

$$\text{total} = \sum_{\text{habits}} C(s, e) + \text{price} \cdot (k - 1)$$

**Write `habit_starts(pages, price, stay)`.** `pages` is a 1-D array of whole numbers. Return the first day of every habit in the plan with the smallest total, in growing order (the first one is always 0), and that total.

**Ties.** Totals that differ by less than `0.000001` count as equal. Among equal plans take the one whose **last** habit starts earliest; if that is equal too, look at the habit before it in the same way, and so on.

Do not change the input.
