Versions of a carrom program play rounds of games. Update their Elo ratings and track which one is **champion**.

**Write `climb_ladder(sizes, games, K, gate)`.** `sizes`: 1-D array of the number of games in rounds 1 to `V - 1`. `games` `(n, 3)`: rows `(a, b, r)` of all rounds in order, `r` the result of `a` in half points: 2, 1 or 0.

Version `0` starts with rating 1000 and is champion. For each new version $v = 1, 2, \ldots, V - 1$:

1. $v$ joins with the champion's rating **now**.
2. The round's games are played **all at the same time**. With ratings $R_a$, $R_b$ at the start of the round, $a$ is expected to get

$$E = \frac{1}{1 + 10^{(R_b - R_a) / 400}}$$

 With real result $s$ (1 win, 0.5 draw, 0 loss), the game adds $K \cdot (s - E)$ to $a$ and takes the same from $b$. A version may play many games, even against the same one; **every game counts**, all using start-of-round ratings.
3. After the round, $v$ becomes champion if its new rating is **at least** `gate` points above the champion's new rating (short by at most `1e-9` still counts).

**Return the final ratings of all `V` versions, and the champion after each round.**
