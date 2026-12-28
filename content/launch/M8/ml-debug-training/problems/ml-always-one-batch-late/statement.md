A lab guesses whether a train will reach late. Every evening the model learns from that day's trains, one step a day. A junior engineer wrote the loop, and you review it.

For a row $x$ the score is $z = x \cdot w$, where $w$ holds one weight per feature, and the chance of being late is $p = \frac{1}{1 + \exp(-z)}$. The label $y$ is 1 for late and 0 for on time. This is what `learn_by_day(days, w, lr)` **should** do. `days` is a list of pairs `(X, y)`, one for each day in order; days may have different numbers of trains. For each day, with $m$ trains:

- Work out the scores with the weights left by the day before (for the first day, the given `w`).
- Note the day's loss at these weights, the mean over its trains (natural log):

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right)$$

- Make the day's step from the day's own rows and scores, where $lr$ is the learning rate:

$$w \leftarrow w - lr \cdot \frac{1}{m} \sum_{i=1}^{m} (p_i - y_i) \, x_i$$

Return the final weights and the list of losses, one per day. Do not change the inputs.

`mean_loss(z, y)` and `gradient(X, z, y)` in the program give $L$ and the sum with $\frac{1}{m}$ in front. Both are right.

**What people see.** After one single day the weights come back exactly as they went in. With many days the losses do fall and the plot looks healthy, but the losses are off from the second day on, and wrong labels on the last day make no difference to the final weights.

The program runs. **Find what is wrong and repair `learn_by_day`.**
