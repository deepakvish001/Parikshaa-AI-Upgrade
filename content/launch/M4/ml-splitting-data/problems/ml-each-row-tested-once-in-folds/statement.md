A kirana shop in Indore wrote down its sale for `n` days, in an order that is already mixed. The owner has one very simple rule to guess the sale of a day: **say the average of the days you have seen**. With so few days, a single test pile would depend on luck. So every day should be in a test pile once.

Cut the list of days into `k` blocks, one after the other, without changing the order. When `n` is not a multiple of `k`, the **first** `n mod k` blocks get one day more than the others.

Then do `k` rounds. In round $j$ the block $B_j$ is the test pile and all other days are the train pile. Let $m_j$ be the average sale of the train pile. The error of the round is the average distance from it:

$$E_j = \frac{1}{|B_j|} \sum_{i \in B_j} |y_i - m_j|$$

Here $y_i$ is the sale of day $i$ and $|B_j|$ is the number of days in the block. The final score is the plain average of the `k` errors, each round counting the same:

$$E = \frac{1}{k} \sum_{j=1}^{k} E_j$$

**Write `fold_errors(sales, k)`.** `sales` is a 1-D float array. Return the `k` errors in the order of the blocks as a 1-D array, and the final score. Do not change the input.

The program around your function reads the cases and prints the results.
