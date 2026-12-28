A loan desk has `T` simple rules. For each of `n` old loans a rule says `+1` (will be paid back) or `-1` (will not). The true answers are known. The desk takes the rules one by one, in the given order. After each rule, the loans it got wrong become heavier, so the next rule is judged mostly on them.

At the start every loan has weight $w_i = 1/n$. In each round, for the rule's answers $h_i$ and the truth $y_i$:

1. The rule's **error** $e$ is the sum of the weights of the loans it got wrong. If $e$ is below `0.000001`, use `0.000001`; if it is above `0.999999`, use `0.999999`.
2. The rule's **voice** is $a = \frac{1}{2} \log \frac{1 - e}{e}$ (natural log). It is negative for a rule that is mostly wrong.
3. Each weight becomes $w_i \cdot \exp(-a \cdot y_i \cdot h_i)$, and then all weights are divided by their sum.

After the last round, the score of a loan is the sum of voice times answer over all rules. The final answer is `+1` when the score is at least `-0.000000001`, so a score of zero gives `+1`; otherwise it is `-1`.

**Write `loud_rounds(y, answers)`.** `y` has shape `(n,)` and `answers` has shape `(T, n)`, one row a rule; both hold whole numbers. Return the `T` voices, the `n` weights after the last round (their sum is 1), and the `n` final answers. Do not change the inputs.

The program around your function reads the cases and prints the results.
