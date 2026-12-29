**Find the bug** in a loop that trains logistic regression with one step per day.

For a row $x$ the score is $z = x \cdot w$ and the chance of "yes" is $p = \frac{1}{1 + \exp(-z)}$; the label $y$ is 1 or 0.

**`learn_by_day(days, w, lr)` should** work like this. `days` is a list of pairs `(X, y)`, one per day in order; days may have different numbers of rows. For each day with $m$ rows:

- Work out the scores with the weights left by the day before (first day: the given `w`).
- Note the day's loss at these weights (natural log):

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right)$$

- Make the day's step from the day's own rows and scores:

$$w \leftarrow w - lr \cdot \frac{1}{m} \sum_{i=1}^{m} (p_i - y_i) \, x_i$$

Return the final weights and the list of losses, one per day. Do not change the inputs.

`mean_loss(z, y)` and `gradient(X, z, y)` give $L$ and the sum with $\frac{1}{m}$ in front. Both are right.

**What people see.** After one single day the weights come back exactly as they went in. With many days the losses fall, but are off from the second day on, and wrong labels on the last day make no difference to the final weights.

**Find what is wrong and repair `learn_by_day`.**
