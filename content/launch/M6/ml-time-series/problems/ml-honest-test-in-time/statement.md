Choose among four forecasting rules by backtesting: at past day $e$ only $x_0, \ldots, x_{e-1}$ are known, and you guess days $e, e+1, \ldots, e + \text{ahead} - 1$.

$m$ is `season`. Rounds are $e = \text{first},\ \text{first} + \text{stride},\ \text{first} + 2 \cdot \text{stride}, \ldots$ while $e + \text{ahead} \le n$.

For day $e + j$, $j = 0, 1, \ldots$:

- rule 0, the last value: $x_{e-1}$
- rule 1, the same place in the rhythm: $x_{e - m + (j \bmod m)}$
- rule 2, the mean of all known days
- rule 3, the line through first and last known day: $x_{e-1} + (j + 1) \cdot \frac{x_{e-1} - x_0}{e - 1}$

A round's scale, from known days only (an error of 50 tickets is large for a small cinema and small for a large one):

$$q_e = \frac{1}{e - m} \sum_{t=m}^{e-1} |x_t - x_{t-m}|$$

$$\text{score} = \frac{1}{q_e} \cdot \frac{1}{\text{ahead}} \sum_{j=0}^{\text{ahead}-1} |x_{e+j} - \text{guess}_j|$$

A round with $q_e = 0$ is left out for all rules. A rule's final score is the mean over the rounds left.

**Write `honest_test(tickets, season, first, ahead, stride)`.** `tickets` is a 1-D array of whole numbers. **Return the best rule** (smallest final score) **and a float array of the four final scores**. Scores at most `1e-9` above the smallest are equal; the smallest rule number wins. With no round left return `-1` and four zeros. Do not change the input.
