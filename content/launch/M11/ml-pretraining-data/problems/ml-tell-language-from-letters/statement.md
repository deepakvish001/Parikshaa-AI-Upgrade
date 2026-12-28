The archive holds papers in several languages, all printed in Roman letters, and the cleaning team wants each language in its own pile. A few lines are already labelled. **Label the rest.**

This is a *reach the bar* problem. Your labels are compared with the judge's answer key, which comes from the model below; it is right on most lines, though not on all. You pass when **at least 85 percent** of all your labels in the test file agree with it.

The model that makes the key. Text has 27 symbols: `a` to `z` and the space. Before every line put a start mark. For language $\lambda$ let $c(\lambda, a, b)$ be how many times symbol $b$ comes right after $a$ (or after the start mark, $a = \text{start}$) in the training lines of $\lambda$, and $c(\lambda, a) = \sum_b c(\lambda, a, b)$. A line $x_1 x_2 \ldots x_n$ with $x_0$ the start mark gets the score

$$s(\lambda) = \log \frac{N_\lambda}{N} + \sum_{i=1}^{n} \log \frac{c(\lambda, x_{i-1}, x_i) + 1}{c(\lambda, x_{i-1}) + 27}$$

where $N_\lambda$ is the number of training lines of $\lambda$ and $N$ of all training lines. The label is the language with the largest score; on an exact tie, the smallest label. The logarithm is natural; any base gives the same labels.

**Write `label_lines(train_lines, train_labels, test_lines, n_lang)`.** Return one label from 0 to `n_lang - 1` for each test line, in order.
