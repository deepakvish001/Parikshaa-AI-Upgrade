**Interviewer:** "You have written the grouping loop before. Now I change two rules. The rows have weights, and nobody gives you the starting centres: you draw them."

A tiffin service asked homes how salty, sour and hot they like their food. Row `i` of `x` is one answer, and `w[i]` is the number of homes that gave exactly this answer. It can be 0. We want `k` groups.

**Drawing the starts.** You get `k` numbers `u[0], ..., u[k-1]`, each from 0 up to but not including 1. For draw `j`, every row has a chance number $a_i$:

- in the first draw $a_i = w_i$;
- later $a_i = w_i \cdot D_i^2$, where $D_i^2$ is the squared distance from row `i` to the **nearest** centre already drawn.

With $A = \sum_i a_i$, take the smallest `i` with $a_0 + a_1 + \dots + a_i > u_j \cdot A$. If $A = 0$, take row 0. That row is centre number `j`. Compare the sums as they are and do not divide them first: then they are exact.

**The loop.** One round does this:

1. Each row picks the centre with the smallest squared distance. Squared distances at most $10^{-6}$ above the smallest count as equal, and the smallest centre number wins.
2. If this is not the first round and no row changed its pick, stop. This round is counted.
3. Each centre moves to the weighted mean $\sum w_i x_i / \sum w_i$ of the rows that picked it. If the weights of these rows add up to 0, or there are none, it stays.

Stop also when `limit` rounds are done.

**Write `group_answers(x, w, u, limit)`.** Return five things: the `k` drawn row numbers, the pick of every row in the last round, the final centres of shape `(k, d)`, the number of rounds, and the **spread** $\sum_i w_i \|x_i - c_i\|^2 / \sum_i w_i$, where $c_i$ is the final place of the centre that row `i` picked. Do not change the inputs.
