Learn, with EM, the long-call chances of two birds when you never see which bird called.

On morning $i$ one of birds A or B makes $m_i$ calls, $s_i$ of them long. A makes a long call with probability $a$, B with $b$, each call on its own; a morning is A's with probability $q$. From guesses of $a$, $b$, $q$, repeat `rounds` times:

1. For every morning, the probability it was A:

$$r_i = \frac{q \, a^{s_i} (1 - a)^{m_i - s_i}}{q \, a^{s_i} (1 - a)^{m_i - s_i} + (1 - q) \, b^{s_i} (1 - b)^{m_i - s_i}}$$

2. Set all three anew:

$$a = \frac{\sum_i r_i s_i}{\sum_i r_i m_i}, \quad b = \frac{\sum_i (1 - r_i) s_i}{\sum_i (1 - r_i) m_i}, \quad q = \frac{1}{n} \sum_i r_i$$

3. If the denominator of $a$ is below `1e-9`, $a$ keeps its old value; same for $b$. Then clip $a$, $b$ and $q$ to 0.001 to 0.999.

**Write `learn_two_birds(longs, totals, a, b, q, rounds)`.** `longs` and `totals` are 1-D integer arrays of length `n`. **Return the final $a$, $b$ and $q$.** A morning can have thousands of calls, so the powers can be too small for a float; the answer must still be right.
