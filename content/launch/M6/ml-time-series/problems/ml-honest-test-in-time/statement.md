A cinema wants to guess how many tickets it will sell on the coming days. Four simple rules are on the table. To choose one fairly, the cinema goes back in time: it stands at a past evening, hides everything after it, guesses, and only then looks.

Let $x_0, \ldots, x_{n-1}$ be the tickets of each day and $m$ the length of the weekly rhythm, `season`. One **round** stands at day $e$: it knows only $x_0, \ldots, x_{e-1}$ and guesses the `ahead` days $e, e+1, \ldots, e + \text{ahead} - 1$. The rounds are $e = \text{first},\ \text{first} + \text{stride},\ \text{first} + 2 \cdot \text{stride}, \ldots$ as long as all guessed days exist, so $e + \text{ahead} \le n$.

**The four rules**, for day $e + j$ with $j = 0, 1, \ldots$:

- rule 0, the last value: $x_{e-1}$
- rule 1, the latest **known** day at the same place in the rhythm: $x_{e - m + (j \bmod m)}$
- rule 2, the mean of all known days
- rule 3, the straight line through the first and the last known day: $x_{e-1} + (j + 1) \cdot \frac{x_{e-1} - x_0}{e - 1}$

**The score of a round.** An error of 50 tickets is large for a small cinema and small for a large one. So the mean absolute error of the round is divided by a scale that comes from the known days only:

$$q_e = \frac{1}{e - m} \sum_{t=m}^{e-1} |x_t - x_{t-m}|$$

$$\text{score} = \frac{1}{q_e} \cdot \frac{1}{\text{ahead}} \sum_{j=0}^{\text{ahead}-1} |x_{e+j} - \text{guess}_j|$$

A round with $q_e = 0$ is left out for all rules. The final score of a rule is the mean of its scores over the rounds that are left.

**Write `honest_test(tickets, season, first, ahead, stride)`.** `tickets` is a 1-D array of whole numbers. Return the number of the best rule (smallest final score) and a float array with the four final scores. Scores that are at most `1e-9` above the smallest count as equal to it; of these, the smallest rule number wins. If no round is left, return `-1` and four zeros. Do not change the input.
