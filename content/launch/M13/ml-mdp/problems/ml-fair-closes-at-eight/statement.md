Rehana pushes a chaat trolley at a fair that closes after `T` turns. There are `S` spots. In every turn she makes one of `A` moves. Move `a` at spot `s` takes the trolley to spot `s2` with chance `P[s, a, s2]`. It earns `crowd[t] * R[s, a]` rupees in turn `t`, because some turns are busier than others. Turns are numbered from 0.

When the last turn is over, the trolley stands at some spot `s`, and that gives `closing[s]` rupees once: negative if she must drag it a long way home. Money one turn later counts `gamma` times as much, and `gamma` may be 1. With $V_T(s) = \text{closing}(s)$, the best expected total from the start of turn $t$ is

$$V_t(s) = \max_a \Big( \text{crowd}_t \cdot R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V_{t+1}(s_2) \Big)$$

**Write `plan_until_close(P, R, crowd, closing, gamma)`.** `P` has the shape `(S, A, S)`, `R` the shape `(S, A)`, `crowd` the length `T` and `closing` the length `S`. Return two things: the best totals at the start of turn 0, an array of length `S`; and a table of whole numbers of the shape `(T, S)`, whose row `t` holds the best move at every spot in turn `t`. Among moves within 0.000001 of the best, take the lowest-numbered one. Do not change the inputs.

The program around your function reads the cases and prints the results.
