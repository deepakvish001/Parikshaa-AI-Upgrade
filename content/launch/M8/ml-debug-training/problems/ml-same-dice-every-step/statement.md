A hostel office wants a model that marks a complaint as urgent (1) or not (0). A complaint is a row $x$ of `d` numbers made from its words. The lab trains with random batches and with **dropout**: in every step some features are switched off for the whole batch. A junior engineer wrote the training, and you review it.

`Dice(seed)` and `sigmoid(z)` $= \frac{1}{1 + \exp(-z)}$ are right and stay as they are. `Dice` is a small random generator: `draw(k)` returns the next `k` numbers, each at least 0 and below 1. The same seed always gives the same stream of numbers.

This is what `train(X, y, w, b, lr, rate, size, steps, seed)` **should** do. All random numbers of the training come from **one** stream, that of `Dice(seed)`, taken one after another without a gap or a repeat. In each of the `steps` steps:

- Take the next `size` numbers $u$ of the stream. Each picks one complaint: number $\lfloor u \cdot n \rfloor$, counted from 0. The same complaint may come more than once, and then it counts each time.
- Take the next `d` numbers, one for each feature in order. Feature $j$ is **kept** in this step when its number is at least `rate`; otherwise it is off.
- In the picked rows put 0 for the features that are off and divide the kept ones by $1 - \text{rate}$. Call such a row $\tilde{x}$.
- With $p_i = \text{sigmoid}(\tilde{x}_i \cdot w + b)$, move both together, where the sums run over the `size` picks and $lr$ is the learning rate:

$$w \leftarrow w - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i) \, \tilde{x}_i \qquad b \leftarrow b - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i)$$

Return the final `w`, the final `b` and `picked`, which says for each of the `n` complaints how many times it was picked. Do not change the inputs.

**What people see.** After hundreds of steps some weights are still exactly at their starting values, to the last digit. A few complaints were picked hundreds of times and most were never picked. Another seed leaves out other complaints and other weights, but the picture is the same. A training of one step is right.

The program runs. **Find what is wrong and repair `train`.**
