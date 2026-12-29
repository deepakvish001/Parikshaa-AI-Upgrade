Run a list of value-update jobs, one after the other, on the same state values of an MDP.

**Write `run_plan(P, R, gamma, V, plan)`.** In state `s`, move `a` gives `R[s, a]` points and leads to `s2` with chance `P[s, a, s2]`. `P` is `(S, A, S)`, `R` `(S, A)`, `V` the first values, `plan` a list of pairs `(word, k)`. With present values, a move is worth

$$Q(s, a) = R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2)$$

where $\gamma$ is `gamma`.

- `hold k`: choose in every state the move with the best $Q$ under present values. Then `k` times replace all values **together** by the $Q$ of these chosen moves. The choice stays fixed for the whole job.
- `walk k`: go through states `0, 1, ..., S - 1`, `k` times. At each, put the best $Q$ into `V[s]` **at once**, so later states use it.
- `urgent k`: `k` times, find the state whose best $Q$ is farthest from `V[s]`, up or down, under the values of this moment, and put its best $Q$ into `V[s]`. Nothing else changes.

Ties: in `hold`, among moves within 0.0000001 of the best take the lowest-numbered one. In `urgent`, among states whose distance is within 0.0000001 of the largest take the lowest-numbered one.

**Return a list with one array per job**: the values right after it. Do not change the inputs. An `urgent` job can be very long, so keep its single steps cheap.
