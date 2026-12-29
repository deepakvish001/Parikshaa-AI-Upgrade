Learn state scores with TD($\lambda$) and accumulating eligibility traces (**footprints**), fast enough for huge inputs.

**Write `hunt_scores(S, moves, points, alpha, gamma, lam)`.** `moves` is an integer array `(n, 2)` with columns $s$ and $z$; `points` a float array of length `n`. All scores $V$ and footprints $e$ start at 0.

A move `(s, r, z)` goes from spot $s$ to spot $z$ with $r$ points. `z` = `-1` means the hunt ended; the next move starts a new hunt. Inside a hunt the next move starts at $z$.

For every move, in this order:

1. $d = r + \gamma \, V[z] - V[s]$ with present scores; if the hunt ended, $V[z]$ is 0.
2. $e[s] \leftarrow e[s] + 1$ (a revisited spot holds more than one print).
3. **Every** spot $x$: $V[x] \leftarrow V[x] + \alpha \, d \, e[x]$.
4. Fade: $e[x] \leftarrow \gamma \, \lambda \, e[x]$. If the hunt ended, set all $e[x] = 0$.

So with $\lambda = 0$ only the spot just left learns; with $\lambda = 1$ news travels back over the whole hunt. In between, it mixes looking 1, 2, 3, ... moves ahead.

**Return the `S` scores after the last move.**

One hunt may have 100000 moves in a park of 100000 spots. Doing step 3 for every spot in every move is far too slow, even with NumPy.
