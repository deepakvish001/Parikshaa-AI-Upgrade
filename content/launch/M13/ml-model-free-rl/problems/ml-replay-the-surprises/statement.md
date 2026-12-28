A samosa stall has a helper program that guesses how many minutes an order will take. It remembers `n` old orders, numbered from 0. For each it knows the last **error** $e_i$: guess minus truth, positive or negative. Now it practises on old orders again, and wants to see badly guessed ones more often.

**Priority.** Order $i$ has the priority $p_i$ and the chance $P_i$ of being picked:

$$p_i = (|e_i| + \varepsilon)^{\alpha}, \quad P_i = \frac{p_i}{S}, \quad S = \sum_i p_i$$

With $\alpha = 0$ all orders are equal.

**Picking.** One round picks `k` orders. Lay the priorities side by side on a line from 0 to $S$, order 0 first. Cut the line into `k` pieces of equal length and take one mark from each piece. For $j = 0, 1, \dots, k - 1$, with the given number $u_j$:

$$m_j = (j + u_j) \cdot \frac{S}{k}$$

The pick is the first order whose running sum $p_0 + \dots + p_i$ is **greater than** $m_j$. An order may be picked twice in a round.

**Weights.** Orders that are seen too often must count less in the learning. Pick $j$, being order $i$, gets

$$w_j = \frac{(n \, P_i)^{-\beta}}{\text{largest such value among the k picks of this round}}$$

**After the round** the helper has practised and has a new error for each pick: `fresh[r, j]` becomes the error of the order picked by mark $j$ in round $r$. If one order was picked more than once, the **last** of its new errors stays. The next round uses the new priorities; inside a round they do not change.

**Write `replay_rounds(errors, alpha, beta, eps, u, fresh)`.** `errors` has length `n`; `u` and `fresh` have shape `(R, k)`, one row a round. Return the picks (integers) and the weights, both of shape `(R, k)`. Do not change the inputs.
