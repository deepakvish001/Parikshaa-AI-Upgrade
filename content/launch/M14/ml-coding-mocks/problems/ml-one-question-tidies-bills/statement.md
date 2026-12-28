**Interviewer:** "A power office knows `n` homes. Every home has `d` numbers, such as rooms and fans, and last month's bill. I may ask **one** yes or no question: is column `c` of this home at most `h`? The homes that say yes go left, the others go right. Which question leaves the bills inside the two groups as close together as possible?"

For a group of $m$ bills with mean $\bar{y}$, the spread is

$$\text{Var} = \frac{1}{m} \sum_{i} (y_i - \bar{y})^2$$

A question that sends $n_L$ homes left and $n_R$ homes right makes the spread fall by

$$\text{fall} = \text{Var}(\text{all}) - \frac{n_L}{n} \text{Var}(\text{left}) - \frac{n_R}{n} \text{Var}(\text{right})$$

A question is allowed when

- `h` is exactly halfway between two **different** values that stand next to each other when column `c` is sorted, and
- each side gets at least `leaf` homes.

**Write `best_question(x, y, leaf)`.** `x` is a float array of shape `(n, d)` and `y` holds the `n` bills. Return the column (counted from 0), the threshold `h` and the fall of the best allowed question.

Falls that are at most `0.0000001` below the largest fall count as equal to it. Among equal ones take the smallest column, then the smallest `h`. If no question is allowed, or the largest fall is not above `0.0000001`, return `-1, 0.0, 0.0`. Do not change the inputs.
