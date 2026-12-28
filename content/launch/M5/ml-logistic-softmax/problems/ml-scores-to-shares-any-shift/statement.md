A mango stall sells `k` kinds of mango. For each of `n` buyers a model gives one score to each kind: the higher the score, the more likely the buyer takes that kind. The stall wants **shares**: `k` positive numbers for each buyer that add up to 1. For one buyer with the scores $s_1, \dots, s_k$ the share of kind $j$ is

$$p_j = \frac{e^{s_j}}{e^{s_1} + e^{s_2} + \dots + e^{s_k}}$$

If the same number $c$ is added to all scores of one buyer, the shares stay the same. One special $c$ makes the bottom of the fraction exactly 1, so that every share is simply $e^{s_j + c}$. Call it the buyer's **shift**.

**Write `row_shares(scores)`.** `scores` is a float array of shape `(n, k)`: one row for each buyer. Return the shares, an array of shape `(n, k)`, and the shifts, an array of shape `(n,)`. Scores can be very large or very small, and every shift is still a finite number. Do not change `scores`.

The program around your function reads the cases and prints the results.
