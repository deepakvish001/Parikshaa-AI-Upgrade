A cab app keeps a **ladder** of its `n` chat helpers. All of them begin at the rating `start`. Then come the duels, one after another: a rider sees two replies and picks the better one. The reply in the first seat has a small advantage, worth `seat` rating points.

When helper $a$ (first seat) meets helper $b$ (second seat), the ladder expects $a$ to take this part of the one point that is at stake:

$$E_a = \frac{1}{1 + 10^{(R_b - R_a - \text{seat}) / 400}} \qquad E_b = 1 - E_a$$

The winner really takes $S = 1$ and the loser $S = 0$; in a tie each takes $S = 0.5$. The duel then moves the ratings of **both at the same moment**:

$$R_a \leftarrow R_a + \text{step} \cdot (S_a - E_a) \qquad R_b \leftarrow R_b + \text{step} \cdot (S_b - E_b)$$

A later duel starts from the ratings the earlier ones left behind. The bonus `seat` is used only inside $E_a$ and $E_b$; it is never added to a rating.

The program in the editor runs, but the team has noticed two things. The sum of all ratings should stay at `n · start` for ever, yet it drifts away. And when two helpers with equal ratings tie again and again with `seat = 0`, both of them sink.

**Repair `ladder(n, duels, start, step, seat)`.** `duels` is an integer array of shape `(m, 3)`; a row holds `a`, `b` and the result: `1` if the first seat won, `2` if the second seat won, `0` for a tie. Return the `n` ratings after the last duel. Do not change the inputs.
