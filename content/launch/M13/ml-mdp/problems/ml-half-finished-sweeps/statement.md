A Ludo robot keeps a score `V[s]` for each of its `S` board situations. In situation `s` it may play one of `A` moves: move `a` gives `R[s, a]` points and leads to situation `s2` with chance `P[s, a, s2]`. Its scores are still rough. With the present scores, a move is worth

$$Q(s, a) = R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2)$$

where $\gamma$ is `gamma`. Between two games there is a short break, never long enough to finish. So the robot follows a **plan**: a list of jobs, done one after the other on the same scores. A job is a word and a whole number `k`.

- `hold k`: In every situation choose the move with the best $Q$ under the present scores. Then, `k` times, replace all scores **together** by the $Q$ of these chosen moves. The choice stays the same for the whole job; only the scores inside $Q$ change.
- `walk k`: Go through the situations `0, 1, ..., S - 1`, `k` times. At each one put the best $Q$ into `V[s]` **at once**, so the next situations already use it.
- `urgent k`: `k` times, find the situation where the best $Q$ is farthest from `V[s]`, up or down, under the scores of this moment. Put its best $Q$ into `V[s]`. Nothing else changes.

Ties: in `hold`, among moves within 0.0000001 of the best take the lowest-numbered one. In `urgent`, among situations whose distance is within 0.0000001 of the largest take the lowest-numbered one.

**Write `run_plan(P, R, gamma, V, plan)`.** `P` has the shape `(S, A, S)`, `R` the shape `(S, A)`, `V` holds the first scores, and `plan` is a list of pairs `(word, k)`. Return a list with one array for each job: the scores right after it. Do not change the inputs. An `urgent` job can be very long, so it pays to keep its single steps cheap.

The program around your function reads the cases and prints the results.
