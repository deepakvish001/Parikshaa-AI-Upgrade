Simulate prioritised replay: pick badly guessed orders more often, weight them, and update their errors.

**Write `replay_rounds(errors, alpha, beta, eps, u, fresh)`.** `errors` has length `n`: the last error $e_i$ (guess minus truth) of each order, numbered from 0. `u` and `fresh` have shape `(R, k)`, one row per round.

**Priority** and chance:

$$p_i = (|e_i| + \varepsilon)^{\alpha}, \quad P_i = \frac{p_i}{S}, \quad S = \sum_i p_i$$

**Picking.** Lay priorities side by side from 0 to $S$, order 0 first. Cut into `k` equal pieces and take one mark per piece, for $j = 0, 1, \dots, k - 1$:

$$m_j = (j + u_j) \cdot \frac{S}{k}$$

The pick is the first order whose running sum $p_0 + \dots + p_i$ is **greater than** $m_j$. An order may be picked twice.

**Weights.** Pick $j$, order $i$, gets

$$w_j = \frac{(n \, P_i)^{-\beta}}{\text{largest such value among the k picks of this round}}$$

**After the round**, `fresh[r, j]` becomes the error of the order picked by mark $j$ in round $r$. If an order was picked more than once, the **last** new error stays. The next round uses the new priorities; inside a round they do not change.

**Return the picks (integers) and the weights, both `(R, k)`.** Do not change the inputs.
