`n` dowels are each either teak or sal, and a notebook has `m` true checks. A check names a set of dowels and says whether the number of teak dowels in it was **odd or even**. You may cut open dowel `i` to see its wood, at a price of `cost[i]`.

**Find the cheapest set of dowels to cut so that, together with the notebook, the wood of every dowel is known for sure.** Print how many dowels are cut and the total price.

- You must pick the dowels to cut **before** seeing anything.
- The odd/even results are not given: the answer does not depend on them.

Write the function `cheapestInspection(n, checks, cost)` (in Python and C: `cheapest_inspection`). `checks[k][i]` is `1` when check `k` names dowel `i`.
