In a detective board game a card is hidden and `m` clue tokens lie on the table. A club wrote down `n` old rounds: the value of every clue and which card was hidden. In the next game a player may turn over only **two** clues. Which two? A case can have 120 clues, which makes 7140 pairs, and more than 3000 rounds.

Use the shares in the old rounds as chances. For a clue $X$ and the card $Y$, the **information** in bits is

$$I(X; Y) = \sum_{x, y} p(x, y) \cdot \log_2 \frac{p(x, y)}{p(x) \cdot p(y)}$$

where only pairs that really occur are added. Two clues seen together are simply one bigger clue whose value is the pair $(x_a, x_b)$; its information is $I(X_a, X_b; Y)$.

Once clue $a$ is known, clue $b$ may still add something. Look only at the rounds where $X_a = v$, find the information between $X_b$ and $Y$ inside that group, and take the average over the groups, each weighted by its share of the rounds:

$$\text{extra} = \sum_v p(X_a = v) \cdot I(X_b; Y \mid X_a = v)$$

**Write `best_clue_pair(clues, card)`.** `clues` is an integer array of shape `(n, m)` and `card` one of shape `(n,)`. Find the pair $a < b$ with the largest $I(X_a, X_b; Y)$. Pairs within `0.000000001` of the largest value are tied: take the smallest `a`, then the smallest `b`. Return `a, b, alone_a, alone_b, extra, together`: the pair (counted from 0), $I(X_a; Y)$, $I(X_b; Y)$, the extra of $b$ once $a$ is known, and $I(X_a, X_b; Y)$.

The program around your function reads the cases and prints the results.
