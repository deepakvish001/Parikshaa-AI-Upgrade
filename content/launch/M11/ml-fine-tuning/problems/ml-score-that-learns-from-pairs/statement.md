At a help desk, a senior reads two answers to the same question and picks the better one. A **reward model** must learn to give the picked answer the higher score.

Each answer is a row of $d$ features. With weights $w$, the score of an answer $x$ is $x \cdot w$. For pair $i$ let $g_i$ be the picked answer, $b_i$ the other one, and

$$m_i = g_i \cdot w - b_i \cdot w$$

the **margin**. The loss over $n$ pairs, with the natural log, is

$$L = -\frac{1}{n} \sum_{i=1}^{n} \log \sigma(m_i), \quad \sigma(z) = \frac{1}{1 + \exp(-z)}$$

**Write `pair_lesson(good, bad, w)`.** `good` and `bad` are float arrays of shape `(n, d)`, `w` has shape `(d,)`. Return three things:

1. the loss $L$,
2. the accuracy: a pair counts 1 when $m_i > 0$, one half when $m_i = 0$, and 0 when $m_i < 0$; take the mean,
3. the gradient $\nabla_w L$, an array of shape `(d,)`.

Margins can be in the thousands, on either side. The answers must still be right and finite. Do not change the inputs.
