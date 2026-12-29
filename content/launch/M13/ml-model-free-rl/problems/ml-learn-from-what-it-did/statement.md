Simulate a player that learns a `(S, A)` score table with SARSA while making `n` moves.

**Write `learn_by_playing(goes, points, start, draws, alpha, gamma, eps)`.** `goes[s, a]` (`(S, A)`) is the stone move `a` leads to from stone `s`, or `-1` if it ends the game; `points[s, a]` its points. `draws` has shape `(n + 1, 2)`. `Q` starts at zeros. Stones and moves are numbered from 0.

Choice number `k`, counted from 0, uses row `k` of `draws`, a pair `(u, v)`:

- if `u < eps`, take move `floor(v * A)`;
- else take the best in row `Q[s]` with the ready function `best_move(row)`: scores within `1e-9` of the best are equal, lowest number wins.

One move, with the player on stone $s$, move $a$ already chosen: get points $r$, land on $z$.

1. If the game goes on, choose the next move $b$ on $z$ **now**, with the table as it is; it will really be made. Target $r + \gamma \, Q[z, b]$.
2. If the game ended, target $r$; a new game starts on stone `start`.
3. Learn: $Q[s, a] \leftarrow Q[s, a] + \alpha \, (\text{target} - Q[s, a])$.
4. If a new game started, choose its first move the same way, after learning.

So move number `k` comes from choice number `k`. The last row of `draws` is only for the last target, unused if that move ends a game.

**Return `Q` after `n` moves and the number of games that ended.**
