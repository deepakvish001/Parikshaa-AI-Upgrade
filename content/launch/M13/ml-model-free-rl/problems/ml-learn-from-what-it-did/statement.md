In our board game **Nadi Paar** a token hops between `S` stones, numbered from 0. On every stone there are the same `A` moves, numbered from 0. The rules are two tables of shape `(S, A)`: `goes[s, a]` is the stone where move `a` leads from stone `s` (perhaps the same stone), or `-1` if that move ends the game; `points[s, a]` are the points it gives.

A computer player starts with a score table `Q` of zeros, shape `(S, A)`, and plays `n` moves. Each **choice** of a move uses one pair `(u, v)`; choice number `k`, counted from 0, uses row `k` of `draws`.

- If `u < eps`, the player tries something: it takes move `floor(v * A)`.
- Otherwise it takes the move with the best score in the row `Q[s]`. The ready function `best_move(row)` gives it: scores within `1e-9` of the best count as equal, and the lowest number wins.

One move goes like this. The player is on stone $s$ and has already chosen $a$. It gets the points $r$ and lands on $z$.

1. If the game goes on, it chooses its next move $b$ on stone $z$ **now**, with the table as it is, and will really make that move next. The target is $r + \gamma \, Q[z, b]$.
2. If the game ended, the target is $r$. A new game starts on stone `start`.
3. Then it learns: $Q[s, a] \leftarrow Q[s, a] + \alpha \, (\text{target} - Q[s, a])$.
4. If a new game started, its first move is chosen in the same way, after the learning.

So move number `k` always comes from choice number `k`.

**Write `learn_by_playing(goes, points, start, draws, alpha, gamma, eps)`.** `draws` has shape `(n + 1, 2)`; its last row serves only the target of the last move, and is unused if that move ends a game. Return `Q` after `n` moves and the number of games that ended.
