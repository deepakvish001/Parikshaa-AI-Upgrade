Find the pair of clue columns that together tell the most about the hidden card.

From `n` old rounds, use shares as chances. For a clue $X$ and card $Y$, the **information** in bits is

$$I(X; Y) = \sum_{x, y} p(x, y) \cdot \log_2 \frac{p(x, y)}{p(x) \cdot p(y)}$$

over pairs that occur. Two clues together are one bigger clue with value $(x_a, x_b)$, with information $I(X_a, X_b; Y)$. The extra that $b$ adds once $a$ is known is

$$\text{extra} = \sum_v p(X_a = v) \cdot I(X_b; Y \mid X_a = v)$$

where each group $X_a = v$ is weighted by its share of rounds.

**Write `best_clue_pair(clues, card)`.** `clues` is an integer array `(n, m)`, `card` `(n,)`. Find the pair $a < b$ with largest $I(X_a, X_b; Y)$. Pairs within `0.000000001` of the largest are tied: smallest `a`, then smallest `b`.

**Return `a, b, alone_a, alone_b, extra, together`:** the pair (from 0), $I(X_a; Y)$, $I(X_b; Y)$, the extra of $b$ given $a$, and $I(X_a, X_b; Y)$.

There can be 120 clues (7140 pairs) and more than 3000 rounds. The surrounding program reads the cases and prints the results.
