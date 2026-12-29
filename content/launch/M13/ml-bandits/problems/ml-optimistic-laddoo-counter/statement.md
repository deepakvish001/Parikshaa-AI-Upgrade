Run the UCB1 rule over `k` counters for `T` rounds and compute the regret.

**Write `hopeful_visits(marks, c)`.** `marks` is an integer array of shape `(k, T)`, marks from 0 to 10. The **first** visit to counter `a` gives `marks[a, 0]`, the second `marks[a, 1]`, and so on, whatever the round is.

Rounds are numbered $t = 1, 2, \dots, T$.

- Rounds 1 to $k$ visit counters 1 to $k$ once each, in order. If $T < k$, stop after round $T$.
- Every later round, give counter $a$ the score

$$H_a = m_a + c \sqrt{\frac{\ln t}{n_a}}$$

$m_a$ is the average mark at counter $a$ so far, $n_a$ the number of visits there, $t$ the round about to be played, $\ln$ the natural log. Visit the largest score. Scores within `1e-9` are equal; the **smallest counter number** wins.

**Regret**: the largest, over counters, of the sum of its first $T$ marks, minus the marks actually got. It can be negative.

**Return an array with the counter of every round, counted from 0, and the regret.**
