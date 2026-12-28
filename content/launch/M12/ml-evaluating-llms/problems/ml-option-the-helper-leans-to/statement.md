A cab app gives its chat helper a multiple-choice test. The helper does not have to write a letter. We put each option after the question and read, for every token of the option, the **log-probability** the helper gave it. An option the helper finds likely has values near 0; an unlikely one has large negative values.

The options have different numbers of tokens, so the table is **padded**: `logp` has shape `(q, k, m)`, and for option `o` of question `i` only the first `lengths[i, o]` of the `m` values are real. The rest are junk and may be any number. If `lengths[i, o]` is 0, that question has no option `o`, and it can never be picked. Every question has at least one option.

With $n$ real tokens and log-probabilities $\ell_1, \dots, \ell_n$, an option gets two scores:

$$\text{total} = \sum_{j=1}^{n} \ell_j \qquad \text{average} = \frac{1}{n} \sum_{j=1}^{n} \ell_j$$

The total is the log-probability of the whole option, so each extra token pulls it down. The average takes the length out.

**Write `pick_options(logp, lengths, right)`.** `right[i]` is the number of the right option of question `i`; options are numbered from 0. Return four things: the picks by total, the picks by average (two integer arrays of length `q`), and the share of right picks for each way. A pick is the option with the **largest** score; if several are equal, the one with the smallest number. Do not change the inputs.

Every log-probability is a multiple of 0.25, so equal scores are exactly equal if you add the tokens first and divide only once, at the end.
