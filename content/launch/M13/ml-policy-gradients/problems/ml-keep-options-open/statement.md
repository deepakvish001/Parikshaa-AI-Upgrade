A Ludo program with `k` tokens gives every token a score, and moves token $j$ with a chance made by softmax from the scores. If one token soon gets all the chance, the program stops trying the others. So it is paid a small bonus for staying open, measured by the entropy with the natural log:

$$H_i = -\sum_{j\ \text{legal}} \pi_{ij} \cdot \log \pi_{ij}$$

Not every token may move. In turn $i$ only the tokens with `legal[i, j] = 1` take part in the softmax. An illegal token has the chance **exactly 0**, whatever its score says, and adds nothing to $H_i$.

- A turn with one legal token has $H_i = 0$, and it counts.
- A turn with no legal token is passed: it does **not** count in the mean.

**Write `openness(scores, legal, beta)`.** Both arrays have the shape `(n, k)`. Return two things:

1. the mean of $H_i$ over the turns that count (0 if none counts);
2. an array of the shape `(n, k)` with the pull of the bonus on each score, $\beta \cdot \partial H_i / \partial z_{ij}$, where $z_{ij}$ is the score of token $j$ in turn $i$. It is not divided by the number of turns. For illegal tokens and passed turns it is 0.

Work out the derivative on paper first. Scores may be in the thousands; no entry may become `nan` or infinite. Do not change the inputs.
