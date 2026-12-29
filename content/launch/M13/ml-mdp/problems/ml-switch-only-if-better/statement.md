Run policy iteration on an MDP, changing a habit only when a move is clearly better.

**Write `improve_habits(P, R, gamma, start)`.** `P` `(S, A, S)`, `R` `(S, A)`, `start` `S` whole numbers: the first habit (move) of each place. Move `a` in place `s` earns `R[s, a]` rupees and leads to `s2` with chance `P[s, a, s2]`. Money one step later counts `gamma` times as much. With habit $h_s$:

$$V(s) = R(s, h_s) + \gamma \sum_{s_2} P(s, h_s, s_2)\, V(s_2)$$

where $\gamma$ is `gamma`. One **round**:

1. Find the exact $V$ of every place under the present habits.
2. For every place and move, find the worth of making that move **once** and then following the present habits.
3. In each place, change the habit only if some move is better than the present one by **more than 0.0000001**. The new habit is the best move; among moves within 0.0000001 of the best, the lowest-numbered one. All places change together.

Stop after the first round in which no habit changes; that round is counted too.

**Return the number of rounds, the last habits and their worth `V`.** Do not change the inputs.
