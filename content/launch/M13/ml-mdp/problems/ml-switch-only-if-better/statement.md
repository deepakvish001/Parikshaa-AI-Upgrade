A kulfi cart moves between `S` places in town. In every place the seller has a **habit**: one of `A` moves that he always makes there. Move `a` in place `s` earns `R[s, a]` rupees and takes the cart to place `s2` with chance `P[s, a, s2]`. Money one step later counts `gamma` times as much.

The worth of place `s` under the present habits is

$$V(s) = R(s, h_s) + \gamma \sum_{s_2} P(s, h_s, s_2)\, V(s_2)$$

where $h_s$ is the habit in place $s$ and $\gamma$ is `gamma`. The seller improves his habits in **rounds**. One round is:

1. Find the exact worth $V$ of every place under the present habits.
2. For every place and move, find the worth of making that move **once** and then following the present habits.
3. In each place, change the habit only if some move is better than the present one by **more than 0.0000001**. The new habit is the best move; among moves within 0.0000001 of the best, the lowest-numbered one. All places change together.

He stops after the first round in which no habit changes. That round is counted too.

**Write `improve_habits(P, R, gamma, start)`.** `P` has the shape `(S, A, S)`, `R` the shape `(S, A)`, and `start` holds `S` whole numbers, the first habits. Return the number of rounds, the last habits and their worth `V`. Do not change the inputs.

The program around your function reads the cases and prints the results.
