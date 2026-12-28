A hostel club trains a carrom program. Every night one more version is saved, and the versions play each other to see who is strongest. The strongest one is the **champion**: it teaches the next version.

Version `0` starts with a rating of 1000 and is the champion. Then there is one round for each new version $v = 1, 2, \ldots, V - 1$:

1. Version $v$ joins with the rating the champion has **now**.
2. The games of the round are played, all **at the same time** on many boards. If $R_a$ and $R_b$ are the ratings at the start of the round, version $a$ is expected to get

$$E = \frac{1}{1 + 10^{(R_b - R_a) / 400}}$$

from a game with version $b$. If it really gets $s$ (1 for a win, 0.5 for a draw, 0 for a loss), the game adds $K \cdot (s - E)$ to the rating of $a$ and takes the same amount from $b$.

3. After the round, version $v$ becomes the champion if its new rating is **at least** `gate` points above the new rating of the champion. A gap that is short by at most `1e-9` is enough too.

A version may play many games in one round, also many against the same version, and **every game counts**. All of them use the ratings from the start of the round.

**Write `climb_ladder(sizes, games, K, gate)`.** `sizes` is a 1-D array with the number of games of the rounds 1 to `V - 1`. `games` has shape `(n, 3)`: the rows `(a, b, r)` of all rounds one after another, where `r` is the result of `a` in half points: 2, 1 or 0. Return the final ratings of all `V` versions and the champion after each round.
