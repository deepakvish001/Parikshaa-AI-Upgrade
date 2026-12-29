A trolley works for `T` turns and then stops. Find the best expected total earnings and the best move for every turn and spot.

**Write `plan_until_close(P, R, crowd, closing, gamma)`.** `P` `(S, A, S)`: move `a` at spot `s` leads to `s2` with chance `P[s, a, s2]`. `R` `(S, A)`, `crowd` length `T`, `closing` length `S`. Turns are numbered from 0.

A move in turn `t` earns `crowd[t] * R[s, a]` rupees. After the last turn, the spot `s` pays `closing[s]` once (it may be negative). Money one turn later counts `gamma` times as much, and `gamma` may be 1. With $V_T(s) = \text{closing}(s)$:

$$V_t(s) = \max_a \Big( \text{crowd}_t \cdot R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V_{t+1}(s_2) \Big)$$

**Return two things:** the best totals at the start of turn 0, an array of length `S`; and a whole-number table `(T, S)` whose row `t` holds the best move at every spot in turn `t`. Among moves within 0.000001 of the best, take the lowest-numbered one. Do not change the inputs.
