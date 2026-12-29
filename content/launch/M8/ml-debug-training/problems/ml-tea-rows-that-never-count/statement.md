**Find the bug** in a training loop that reads several small batches and then takes **one** step for all of them.

The model is $\hat{y} = x \cdot w$. **`train(X, y, w, lr, epochs, size, every, limit)` should:**

- in each epoch go through the rows once, in order, in small batches of `size` rows (the last may be shorter);
- every `every` small batches in a row form a **group**. A group never reaches into the next epoch, so the last group may have fewer small batches.
- Each group gives exactly one step, also a short one, the same as if all its $m$ rows were in memory at once. With $w$ as before the step:

$$g = \frac{2}{m} \sum_{i \in \text{group}} (x_i \cdot w - y_i) \cdot x_i$$

- With $s = \|g\| = \sqrt{\sum_j g_j^2}$: if $s$ is more than `limit`, multiply $g$ by $\text{limit} / s$. Then $w \leftarrow w - \text{lr} \cdot g$.

Return the final weights and the list of all lengths $s$, one per step, as they were **before** shortening. Do not change the inputs.

**What people see.** `size` 2 with `every` 4 should give the same as `size` 8 with `every` 1. It does while `limit` is huge and the row count divides evenly. With a small `limit` they differ. With an uneven row count they differ too: you can write anything into the last few rows and the weights stay the same.

**Find what is wrong and repair `train`.**
