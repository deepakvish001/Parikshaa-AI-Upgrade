Turn each buyer's `k` scores into shares: `k` positive numbers that add up to 1. Also return the shift that does it. For one buyer with scores $s_1, \dots, s_k$ the share of kind $j$ is

$$p_j = \frac{e^{s_j}}{e^{s_1} + e^{s_2} + \dots + e^{s_k}}$$

Adding the same number $c$ to all scores of a buyer keeps the shares the same. One special $c$ makes the bottom of the fraction exactly 1, so that every share is simply $e^{s_j + c}$. Call it the buyer's **shift**.

**Write `row_shares(scores)`.** `scores` is a float array of shape `(n, k)`, a row per buyer. **Return the shares**, shape `(n, k)`, **and the shifts**, shape `(n,)`. Scores can be very large or very small, and every shift is still a finite number. Do not change `scores`.
