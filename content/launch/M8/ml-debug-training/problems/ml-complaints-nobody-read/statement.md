**Find the bug** in a training loop for logistic regression with random batches and **dropout** (some features switched off for the whole batch in each step).

`Dice(seed)` and `sigmoid(z)` $= \frac{1}{1 + \exp(-z)}$ are right and stay as they are. `draw(k)` returns the next `k` numbers of the generator, each at least 0 and below 1.

**`train(X, y, w, b, lr, rate, size, steps, seed)` should** use one stream of `Dice(seed)`, from its first number, in this order. In each of `steps` steps:

- Take the next `size` numbers $u$. Each picks row number $\lfloor u \cdot n \rfloor$, from 0. A row picked twice counts twice.
- Take the next `d` numbers, one per feature in order. Feature $j$ is **kept** when its number is at least `rate`.
- In the picked rows put 0 for switched-off features and divide the kept ones by $1 - \text{rate}$, giving $\tilde{x}$.
- With $p_i = \text{sigmoid}(\tilde{x}_i \cdot w + b)$, move both together, summing over the `size` picks:

$$w \leftarrow w - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i) \, \tilde{x}_i \qquad b \leftarrow b - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i)$$

Return the final `w`, final `b` and `picked`: how many times each of the `n` rows was picked. Do not change the inputs.

**What people see.** After hundreds of steps some weights are exactly at their starting values. A few rows were picked hundreds of times, most never. Another seed leaves out others, but looks the same. A training of one step is right.

**Find what is wrong and repair `train`.**
