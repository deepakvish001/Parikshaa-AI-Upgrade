A cab app wants to replace its chat helper. The old and the new version answered the **same** `q` questions. `old[j]` and `new[j]` are 1 if the answer to question `j` was right, else 0.

The questions carry tags such as "refund", "night ride" or "Hindi". Each tag is one **slice**: `tags[i, j]` is 1 if question `j` belongs to slice `i`. A question can be in several slices, or in none.

A question **broke** if the old version was right and the new one is wrong. It was **fixed** if it is the other way round. All other questions say nothing about a change.

**Proof of harm.** For a slice with `b` broken and `f` fixed questions, the chance of so much harm by luck is

$$p = P(X \ge b), \quad X = \text{heads in } b + f \text{ throws of a fair coin}$$

With `b + f` = 0 this gives $p = 1$.

**Many slices.** With many slices some look bad by luck alone, so each $p$ is raised. Put all `s` slices in order of rising $p$. Multiply the first by `s`, the second by `s - 1`, and so on, the last by 1. A raised value is never above 1, and never below the raised value of a slice earlier in the order. A slice is **blocked** when its raised value is at most `alpha`.

**Proof of gain.** Over all `q` questions, each counted once, let $g$ be the chance of at least as many **fixed** questions as seen, by the same coin.

**The decision.** `stop` if any slice is blocked. Otherwise `ship` if $g \le$ `alpha`. Otherwise `wait`: more questions are needed.

**Write `release_gate(old, new, tags, alpha)`.** `tags` has shape `(s, q)`. Return the array of raised values in the order of the slices, then $g$, then the decision as a string. Do not change the inputs.
