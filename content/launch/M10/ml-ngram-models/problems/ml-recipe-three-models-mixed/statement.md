A recipe app has three models that guess the next word. The first looks at no earlier word, the second at one, the third at two. The third is sharp but often knows nothing; the first always knows a little. The app will **mix** them, and recipes kept aside will teach it how much to trust each one.

`P` has shape `(M, 3)`: `P[i, j]` is the probability that model `j` gave to the word that really came at place `i`. The same row can come many times in the recipes, so it is stored once and `times[i]` says how often it came. Call it $n_i$.

With weights $w_0, w_1, w_2$ (positive, sum 1) the mix gives place $i$ the probability $m_i = w_0 P_{i0} + w_1 P_{i1} + w_2 P_{i2}$. A row in which all three probabilities are 0 is **left out** of everything below. Over the other rows, with $N = \sum_i n_i$, the score of the weights is

$$S(w) = \exp\left(-\frac{1}{N} \sum_i n_i \ln m_i\right)$$

One round of learning makes all three new weights from the old ones:

$$w_j^{\text{new}} = \frac{1}{N} \sum_i n_i \cdot \frac{w_j P_{ij}}{m_i}$$

**Write `mix_weights(P, times, start, rounds)`.** Begin with the weights `start` and do exactly `rounds` rounds. Return two arrays: the 3 final weights, and the `rounds + 1` scores: of `start`, and then after each round. If **every** row is left out, the weights stay `start` and all scores are infinity. Do not change the inputs.

The program around your function reads the cases and prints the results.
