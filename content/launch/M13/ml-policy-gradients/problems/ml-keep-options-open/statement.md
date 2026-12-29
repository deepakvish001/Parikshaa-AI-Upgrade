Compute the entropy of a softmax over only the legal moves, and the gradient of the entropy bonus.

**Write `openness(scores, legal, beta)`.** Both arrays are `(n, k)`: turn $i$, token $j$. Only tokens with `legal[i, j] = 1` take part in the softmax; an illegal token has chance **exactly 0**, whatever its score. With natural log:

$$H_i = -\sum_{j\ \text{legal}} \pi_{ij} \cdot \log \pi_{ij}$$

- A turn with one legal token has $H_i = 0$, and it counts.
- A turn with no legal token does **not** count in the mean.

**Return two things:**

1. the mean of $H_i$ over counted turns (0 if none);
2. an `(n, k)` array of $\beta \cdot \partial H_i / \partial z_{ij}$, with $z_{ij}$ the score. It is not divided by the number of turns. It is 0 for illegal tokens and uncounted turns.

Work out the derivative on paper first. Scores may be in the thousands; no entry may become `nan` or infinite. Do not change the inputs.
