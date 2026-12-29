Run AdaBoost over `T` given rules, one by one in order. For each of `n` old loans a rule says `+1` or `-1`, and the true answers are known.

At the start every loan has weight $w_i = 1/n$. In each round, for rule answers $h_i$ and truth $y_i$:

1. The **error** $e$ is the sum of the weights of the loans the rule got wrong. Below `0.000001` use `0.000001`; above `0.999999` use `0.999999`.
2. The **voice** is $a = \frac{1}{2} \log \frac{1 - e}{e}$ (natural log). It is negative for a mostly wrong rule.
3. Each weight becomes $w_i \cdot \exp(-a \cdot y_i \cdot h_i)$, then all are divided by their sum.

After the last round, a loan's score is the sum of voice times answer. The final answer is `+1` when the score is at least `-0.000000001` (so zero gives `+1`), otherwise `-1`.

**Write `loud_rounds(y, answers)`.** `y` has shape `(n,)`, `answers` shape `(T, n)`, a row per rule; whole numbers. **Return the `T` voices, the `n` weights after the last round** (sum 1), **and the `n` final answers**. Do not change the inputs.
