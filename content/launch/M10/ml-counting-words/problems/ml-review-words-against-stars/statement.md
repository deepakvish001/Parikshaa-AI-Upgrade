A tiffin shop has `n` reviews. Each one is marked happy (1) or unhappy (0). The owner wants the few words whose presence has the most to do with that mark.

For one word, put every review in one of four boxes:

| | happy | unhappy |
|---|---|---|
| has the word | $a$ | $b$ |
| does not have it | $c$ | $d$ |

A review **has** a word if it uses it at least once; using it five times is still one review. If the word had nothing to do with the mark, a box would hold about

$$E = \frac{\text{row total} \cdot \text{column total}}{n}$$

reviews. The score of the word adds up, over the four boxes, how far the real count $O$ is from $E$:

$$\text{score} = \sum_{\text{4 boxes}} \frac{(O - E)^2}{E}$$

If any row total or column total is 0, the score is 0.

**Write `telling_words(X, happy, k)`.** `X` is an integer array of shape `(n, V)`: `X[i, w]` is how many times review `i` uses word `w`. `happy` has shape `(n,)`. Round every score to 9 decimals, then return three arrays of length `k`: the word numbers, their scores and their sides. The largest score comes first; for equal rounded scores the **smaller word number** comes first. The side is `1` if the share of happy reviews that have the word is larger than the share of unhappy ones, `-1` if it is smaller, and `0` if the score is 0. Do not change the inputs.
