Children run treasure hunts between `S` spots of a park, numbered from 0. Every spot has a score $V$: how many points still come from here. All scores start at 0. On the sand each step leaves a **footprint**, and footprints fade. When a move goes better or worse than expected, every spot with a footprint learns from it, fresh prints more than faded ones.

A move is `(s, r, z)`: from spot $s$ the child got $r$ points and is now at spot $z$. If $z$ is `-1`, the hunt ended with this move, and the next move starts a new hunt on clean sand. Inside a hunt the next move always starts at $z$.

Let $e[x]$ be the strength of the prints at spot $x$, 0 at the start. For every move, in this order:

1. The surprise is $d = r + \gamma \, V[z] - V[s]$, with the scores as they are now. If the hunt ended, $V[z]$ counts as 0.
2. A new print is added: $e[s] \leftarrow e[s] + 1$. A spot visited again has more than one print.
3. **Every** spot $x$ learns: $V[x] \leftarrow V[x] + \alpha \, d \, e[x]$.
4. All prints fade: $e[x] \leftarrow \gamma \, \lambda \, e[x]$. If the hunt ended, all prints are wiped away: $e[x] = 0$.

With $\lambda = 0$ only the spot just left learns. With $\lambda = 1$ news travels back over the whole hunt. In between, the update is a mix of looking 1, 2, 3, ... moves ahead, where looking one move further counts $\lambda$ times as much.

**Write `hunt_scores(S, moves, points, alpha, gamma, lam)`.** `moves` is an integer array of shape `(n, 2)` with the columns $s$ and $z$; `points` is a float array of length `n`. Return the `S` scores after the last move.

One hunt may have 100000 moves in a park of 100000 spots. Doing step 3 for every spot in every move is far too slow, even with NumPy.
