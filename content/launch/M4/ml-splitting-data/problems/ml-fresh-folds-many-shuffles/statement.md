Run k-fold validation of a booth-average rule once for each of `R` shuffles, and report the scores, their average and their spread.

Row `i` belongs to booth `booth[i]` and shows `packets[i]`. Each line of `orders` is one shuffle: at place `p` of the mixed list stands row `orders[r][p]`. Places and rows are numbered from 0.

For every shuffle $r$:

1. Deal the mixed list like cards: the row at place `p` goes to pile `p mod k`.
2. Each pile is the test pile once, and all other piles together are the train pile. The guess $\hat{y}_i$ for a test row is the average of the **train** rows of the same booth. If the train pile has no row of this booth, the guess is the average of **all** its rows.
3. Every row now has one guess. The score of the shuffle is

$$S_r = \sqrt{\frac{1}{n} \sum_{i} (y_i - \hat{y}_i)^2}$$

Here $y_i$ is `packets[i]`. Then take the average $\bar{S}$ of the `R` scores and their spread

$$\text{spread} = \sqrt{\frac{1}{R - 1} \sum_{r} (S_r - \bar{S})^2}$$

With only one shuffle (`R = 1`) the spread is `0`.

**Write `score_shuffles(booth, packets, orders, k)`.** `booth` and `packets` are 1-D integer arrays of length `n`, `orders` a 2-D integer array with `R` rows and `n` columns. **Return the 1-D array of the `R` scores, their average and the spread.** Do not change the inputs. There can be 200 piles, and all shuffles together can hold 160,000 rows.
