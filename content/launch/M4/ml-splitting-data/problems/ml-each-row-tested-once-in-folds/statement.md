Test a very simple rule, **guess the average of the days you have seen**, with k-fold cross-validation, so that every day is tested once. The days are already mixed.

Cut the list of `n` days into `k` blocks, one after the other, without changing the order. When `n` is not a multiple of `k`, the **first** `n mod k` blocks get one day more than the others.

In round $j$ the block $B_j$ is the test pile and all other days are the train pile. Let $m_j$ be the average sale of the train pile. The error of the round is

$$E_j = \frac{1}{|B_j|} \sum_{i \in B_j} |y_i - m_j|$$

Here $y_i$ is the sale of day $i$ and $|B_j|$ the number of days in the block. The final score is the plain average of the `k` errors, each round counting the same:

$$E = \frac{1}{k} \sum_{j=1}^{k} E_j$$

**Write `fold_errors(sales, k)`.** `sales` is a 1-D float array. **Return the `k` errors** in the order of the blocks as a 1-D array, **and the final score**. Do not change the input.
