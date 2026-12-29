Find at which desk (transformer layer) each answer was really decided, by reading intermediate rows early.

`R` has shape `(L + 1, n, d)`: `R[0, i]` is the row of place `i` before the first of `L` desks, `R[j, i]` after desk `j` (each desk **adds** a row of `d` numbers). Read any row `x` as if it were the last:

$$\text{read}(x) = \left(g \odot \frac{x - \text{mean}(x)}{s(x)} + b\right) U^\top, \qquad s(x) = \sqrt{\text{var}(x) + 10^{-5}}$$

`g` and `b` are the last norm's gain and shift (variance divides by `d`); `U`, shape `(V, d)`, is the output table, giving a score for each of `V` answers. A row's answer has the largest score; ties go to the smaller number.

For every place report:

1. **The desk of the decision**: the smallest `j` such that the answers read from `R[j], R[j + 1], ..., R[L]` all equal the final one, read from `R[L]`. An answer right early and later changed does not count.
2. **The curve**: for `j = 0..L`, the chance of the final answer in the softmax of `read(R[j])`.
3. **The shares**: `A` is the final answer, `B` the best other one in the last reading (tie: smaller number). Split the gap, score of `A` minus score of `B`, into `L + 2` parts that add up to it exactly: what `R[0]` gives, what each desk's added row gives, and last what the shift `b` gives. Keep the scale **frozen**: divide every part by the $s(x)$ of the final row `R[L, i]`.

**Write `when_decided(R, g, b, U)`.** Return the desks (integers, shape `(n,)`), curves `(n, L + 1)` and shares `(n, L + 2)`. Do not change the inputs.
