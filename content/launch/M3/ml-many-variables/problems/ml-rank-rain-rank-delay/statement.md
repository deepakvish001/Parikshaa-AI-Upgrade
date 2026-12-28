For `n` days a station has the rain in millimetres and the delay of the evening train in minutes. One flood day with a delay of 900 minutes can spoil any average, so the office does not want to use the sizes. It asks only about the **order**: do the wetter days have the longer delays?

Give each value of a list its **place**: the smallest gets 1, the next 2, and so on up to `n`. Equal values share: each of them gets the average of the places they take up together. For example the list 30, 10, 30 has the places 2.5, 1, 2.5.

Let $a_k$ and $b_k$ be the places of day $k$ in the rain list and in the delay list, and $\bar{a}$, $\bar{b}$ their means. The answer is

$$\rho = \frac{\sum_{k} (a_k - \bar{a})(b_k - \bar{b})}{\sqrt{\sum_{k} (a_k - \bar{a})^2} \cdot \sqrt{\sum_{k} (b_k - \bar{b})^2}}$$

It is 1 when both lists have exactly the same order and -1 when the orders are opposite.

**Write `order_match(rain, delay)`.** Both are 1-D float arrays with `n` values. Return $\rho$ as one number. If all values of one list are equal, that list has no order: return `0`. Do not change the inputs. There can be 50000 days in one case, so the function must also be fast.

The program around your function reads the cases and prints the results.
