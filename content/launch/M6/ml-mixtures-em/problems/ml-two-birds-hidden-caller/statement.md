Every morning **one** of two birds, A or B, sits behind the hostel and calls. On morning $i$ it makes $m_i$ calls, and $s_i$ of them are long. Bird A makes a long call with probability $a$, bird B with probability $b$, each call on its own. A morning belongs to A with probability $q$. Nobody sees which bird it was.

Start from given guesses of $a$, $b$ and $q$ and repeat this round `rounds` times:

1. For every morning find $r_i$, the probability that it was bird A, from the present values:

$$r_i = \frac{q \, a^{s_i} (1 - a)^{m_i - s_i}}{q \, a^{s_i} (1 - a)^{m_i - s_i} + (1 - q) \, b^{s_i} (1 - b)^{m_i - s_i}}$$

2. Set all three values anew from these $r_i$:

$$a = \frac{\sum_i r_i s_i}{\sum_i r_i m_i}, \quad b = \frac{\sum_i (1 - r_i) s_i}{\sum_i (1 - r_i) m_i}, \quad q = \frac{1}{n} \sum_i r_i$$

3. If the denominator of $a$ is below `1e-9`, $a$ keeps its old value; the same for $b$. Then clip $a$, $b$ and $q$ to the range from 0.001 to 0.999.

**Write `learn_two_birds(longs, totals, a, b, q, rounds)`.** `longs` and `totals` are 1-D integer arrays of length `n`. Return the final $a$, $b$ and $q$. A morning can have thousands of calls, so the powers above can be too small for a float; the answer must still be right.
