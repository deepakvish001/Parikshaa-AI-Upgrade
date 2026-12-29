Find the single question "is column `c` at most `h`?" that lowers the spread of the bills the most.

**Write `best_question(x, y, leaf)`.** `x` is a float array `(n, d)`, `y` holds the `n` bills. For a group of $m$ bills with mean $\bar{y}$:

$$\text{Var} = \frac{1}{m} \sum_{i} (y_i - \bar{y})^2$$

Homes that answer yes go left ($n_L$), others right ($n_R$):

$$\text{fall} = \text{Var}(\text{all}) - \frac{n_L}{n} \text{Var}(\text{left}) - \frac{n_R}{n} \text{Var}(\text{right})$$

A question is allowed when:

- `h` is exactly halfway between two **different** neighbouring values of column `c` sorted;
- each side gets at least `leaf` homes.

**Return the column (from 0), the threshold `h` and the fall** of the best allowed question. Falls at most `0.0000001` below the largest are equal; then smallest column, then smallest `h`. If none is allowed, or the largest fall is not above `0.0000001`, return `-1, 0.0, 0.0`. Do not change the inputs.
