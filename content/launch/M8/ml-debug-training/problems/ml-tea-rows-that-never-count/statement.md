A tea garden guesses how many kilos a field will give. The model is trained on an old phone that can hold only `size` rows at a time. To act like a machine with more memory, it reads several small batches and then takes **one** step for all of them. The loop was written by a junior engineer, and you review it.

The model guesses $\hat{y} = x \cdot w$, with one weight per column. This is what `train(X, y, w, lr, epochs, size, every, limit)` **should** do:

- One epoch goes through the rows once, in the given order, in small batches of `size` rows. The last small batch holds what is left, so it may be shorter.
- Every `every` small batches in a row form a **group**. A group never reaches into the next epoch, so the last group of an epoch may have fewer small batches.
- Each group gives exactly one step, also a short one. Its step must be the same as if all its $m$ rows had been in memory at once. With $w$ as it was before the step, take the slope of the mean squared error over the $m$ rows of the group:

$$g = \frac{2}{m} \sum_{i \in \text{group}} (x_i \cdot w - y_i) \cdot x_i$$

- Let $s = \|g\| = \sqrt{\sum_j g_j^2}$ be its length. If $s$ is more than `limit`, multiply $g$ by $\text{limit} / s$; otherwise leave it. Then $w \leftarrow w - \text{lr} \cdot g$.

The function returns the final weights and the list of all lengths $s$, one for each step, as they were **before** any shortening. It does not change its inputs.

**What people see.** With `size` 2 and `every` 4 the result should be the same as with `size` 8 and `every` 1. It is, as long as `limit` is huge and the number of rows divides evenly. With a small `limit` the two differ. With an uneven number of rows they differ too: in a run of one epoch you can write anything into the last few rows, and the weights stay the same.

The program runs. **Find what is wrong and repair `train`.**
