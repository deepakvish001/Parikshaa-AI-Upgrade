A joiner has `n` dowels in a crate. Each one is either teak or sal, but they look the same after polishing. His notebook has `m` old checks. A check names a set of dowels and says whether the number of teak dowels in that set was **odd or even**. All the notes are true.

He may also cut open dowel `i` to see its wood, at a price of `cost[i]`. He must pick the dowels to cut **before** seeing anything.

**Find the cheapest set of dowels to cut so that, together with the notebook, the wood of every dowel is known for sure.** Print how many dowels he cuts and the total price. The odd/even results are not given: the answer does not depend on them.

Write the function `cheapestInspection(n, checks, cost)` (in Python and C: `cheapest_inspection`). `checks[k][i]` is `1` when check `k` names dowel `i`.
