Return the Spearman correlation between rain and delay, with tied values sharing average ranks.

One flood day with a delay of 900 minutes spoils any average, so only the **order** counts. Give each value of a list its **place**: smallest 1, next 2, up to `n`. Equal values each get the average of the places they cover: 30, 10, 30 gives 2.5, 1, 2.5.

With $a_k$, $b_k$ the places of day $k$ in the two lists and $\bar{a}$, $\bar{b}$ their means:

$$\rho = \frac{\sum_{k} (a_k - \bar{a})(b_k - \bar{b})}{\sqrt{\sum_{k} (a_k - \bar{a})^2} \cdot \sqrt{\sum_{k} (b_k - \bar{b})^2}}$$

(1: same order, -1: opposite).

**Write `order_match(rain, delay)`.** Both are 1-D float arrays of `n` values (rain in mm, delay in minutes).

**Return $\rho$ as one number.** If all values of a list are equal, return `0`. Do not change the inputs.

There can be 50000 days, so be fast. The surrounding program reads the cases and prints the results.
