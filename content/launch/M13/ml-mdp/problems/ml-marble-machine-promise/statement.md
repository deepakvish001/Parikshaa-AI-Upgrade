A marble machine at a mela never ends: the marble sits on one of `S` pegs, the player pulls one of `A` levers, gets points `R[s, a]` (they can be negative) and the marble jumps to peg `s2` with chance `P[s, a, s2]`. Points one pull later count `gamma` times as much. The **true score** of a peg is the best total a perfect player can expect from there:

$$V(s) = \max_a \Big( R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2) \Big)$$

where $\gamma$ is `gamma`. The function in the editor starts from zeros and sweeps over all pegs until the scores settle. It must promise that **every score it returns is at most `close` away from the true score**. It also returns the best lever of every peg.

**It breaks this promise.** The players report:

- With a small `gamma` the scores look right. With `gamma` near 1 they are wrong by much more than `close`, and always on the same side.
- On a machine where every pull loses points, the scores are wrong even with a small `gamma`.

**Find what is wrong and repair `settle_scores(P, R, gamma, close)`.** `P` has the shape `(S, A, S)` and `R` the shape `(S, A)`. Return the scores and the best levers. Among levers whose totals are within 0.001 of the best, return the lowest-numbered one. Do not change the inputs.

The program around your function calls it with `close = 0.0000001` and prints the results.
