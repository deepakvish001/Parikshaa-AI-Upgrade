Meena is making a board game. A program plays it `n` times and notes the final score of every run. She wants the **true average score**, but the plain average of a few runs is noisy.

Each run also gives `k` **side numbers**, such as the total of the dice or the red cards drawn. Their true averages are known from the rules of the game. If the dice came up high in these runs, the scores are probably too high as well, and part of that can be taken back.

Let $y_i$ be the score of run $i$, $x_{ij}$ its side number $j$, and $m_j$ the true average of side number $j$. For any weights $b_1, \dots, b_k$ the corrected score of run $i$ is

$$z_i = y_i - \sum_{j=1}^{k} b_j \, (x_{ij} - m_j)$$

Choose the weights that make the spread of the corrected scores around **their own mean**, $\sum_i (z_i - \bar z)^2$, as small as possible. If many choices of weights give that same smallest spread, take the one with the smallest $\sum_j b_j^2$. So a side number that is equal in all runs gets weight 0, and a side number that is listed twice shares its weight equally.

**Write `pull_guess(y, x, m)`.** `y` has shape `(n,)`, `x` has shape `(n, k)` and `m` has shape `(k,)`; all are floats. Return three things:

1. the mean $\bar z$ of the corrected scores;
2. the part of the spread that is left, $\sum_i (z_i - \bar z)^2 \,/\, \sum_i (y_i - \bar y)^2$, or `1.0` if all the scores are equal;
3. the array of the `k` weights.

In the data, columns are either tied to each other exactly or clearly not tied. Rounding still leaves tiny dust, so treat a spread below $10^{-10}$ of the largest one as zero.
