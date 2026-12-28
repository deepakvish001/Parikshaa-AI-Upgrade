A letter goes past `L` desks (the blocks of a transformer). Every desk **adds** a row of `d` numbers to the row of each word, and only after the last desk is the row turned into an answer. But at which desk was the answer really decided? We open the machine and read it early.

`R` has shape `(L + 1, n, d)`. `R[0, i]` is the row of place `i` before the first desk, and `R[j, i]` its row after desk `j`. Any such row `x` can be read as if it were the last one:

$$\text{read}(x) = \left(g \odot \frac{x - \text{mean}(x)}{s(x)} + b\right) U^\top, \qquad s(x) = \sqrt{\text{var}(x) + 10^{-5}}$$

This is the model's own last norm, with gain `g` and shift `b` (the variance divides by `d`), and its output table `U` of shape `(V, d)`. The result is one score for each of `V` answers. The answer read from a row is the one with the largest score; if scores are equal, the smaller number.

For every place report three things:

1. **The desk of the decision**: the smallest `j` such that the answers read from `R[j], R[j + 1], ..., R[L]` are all the final answer, the one read from `R[L]`. An answer that was right early and then changed does not count yet.
2. **The curve**: for `j = 0..L`, the chance of the final answer in the softmax of `read(R[j])`.
3. **The shares**: let `A` be the final answer and `B` the second, the best of all the others in the last reading (if equal, the smaller number). The gap is the final score of `A` minus that of `B`. Split it into `L + 2` parts that add up to the gap exactly: what `R[0]` gives, what each desk's added row gives, and last what the shift `b` gives. For this, keep the scale **frozen**: every part is divided by the same number, the $s(x)$ of the final row `R[L, i]`.

**Write `when_decided(R, g, b, U)`.** Return the desks as a whole-number array of shape `(n,)`, the curves of shape `(n, L + 1)` and the shares of shape `(n, L + 2)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
