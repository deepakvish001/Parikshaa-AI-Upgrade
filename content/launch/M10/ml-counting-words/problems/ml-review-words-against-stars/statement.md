Pick the words whose presence is most linked to happy (1) or unhappy (0) reviews, by the chi-square score.

For one word, over `n` reviews:

| | happy | unhappy |
|---|---|---|
| has the word | $a$ | $b$ |
| does not have it | $c$ | $d$ |

A review **has** a word if it uses it at least once. The expected count of a box is

$$E = \frac{\text{row total} \cdot \text{column total}}{n}$$

and over the four boxes, with real count $O$:

$$\text{score} = \sum_{\text{4 boxes}} \frac{(O - E)^2}{E}$$

If any row or column total is 0, the score is 0.

**Write `telling_words(X, happy, k)`.** `X` is `(n, V)` integers: `X[i, w]` is how often review `i` uses word `w`; `happy` is `(n,)`. Round scores to 9 decimals, then return three length-`k` arrays: word numbers, scores and sides. Largest first; ties by **smaller word number**. Side is `1` if the share of happy reviews with the word is larger than of unhappy ones, `-1` if smaller, `0` if the score is 0. Do not change the inputs.
