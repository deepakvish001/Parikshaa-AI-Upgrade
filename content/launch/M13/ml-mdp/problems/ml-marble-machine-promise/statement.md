`settle_scores(P, R, gamma, close)` runs value iteration from zeros. It must promise that **every score it returns is at most `close` away from the true score**, but it breaks this promise:

- with small `gamma` the scores look right; with `gamma` near 1 they are wrong by much more than `close`, always on the same side;
- when every pull loses points, the scores are wrong even with small `gamma`.

**Find what is wrong and repair it.** `P` `(S, A, S)`: lever `a` on peg `s` leads to `s2` with chance `P[s, a, s2]`. `R` `(S, A)`: `R[s, a]` are the points (can be negative). Points one step later count `gamma` times as much. The true score is

$$V(s) = \max_a \Big( R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2) \Big)$$

where $\gamma$ is `gamma`.

**Return the scores and the best levers.** Among levers within 0.001 of the best, return the lowest-numbered one. Do not change the inputs. The surrounding program calls it with `close = 0.0000001`.
