**Find the smallest amount the district must pay to connect all villages, and which road's offer it should accept.**

- There are `n` villages and `m` proposed two-way roads. Road `j` joins `u` and `v`, costs `w` lakh rupees, and a sponsor offers to pay `s` lakh of it (`s` is never more than `w`).
- The district builds any roads it likes so that every village can reach every other one.
- It may accept **at most one** sponsor offer, and the offer counts only if that road is built.
- Roads are numbered `1` to `m` in input order. If several offers give the same smallest amount, take the smallest road number.
- If no offer makes the amount smaller than accepting none, the road number is `0`. If the villages cannot all be connected, print `-1 0`.

Write `bestPlan(n, roads)` (in Python and C: `best_plan`). Each road is `u v w s`.
