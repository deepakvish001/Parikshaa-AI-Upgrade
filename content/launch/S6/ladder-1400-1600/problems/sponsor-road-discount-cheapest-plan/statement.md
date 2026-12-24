A district wants to connect `n` villages. There are `m` proposed roads. Road `j` joins villages `u` and `v`, works both ways, costs `w` lakh rupees, and has a local sponsor who offers to pay `s` lakh of it (`s` is never more than `w`).

The district builds any roads it likes so that every village can reach every other one. By its rules it may accept **at most one** sponsor offer, and that offer counts only if that road is built.

**Find the smallest amount the district must pay, and which road's offer it should accept.**

Roads are numbered `1` to `m` in input order. If several offers give the same smallest amount, take the smallest road number. If accepting an offer makes the amount no smaller than accepting none, the road number is `0`. If the villages cannot all be connected, print `-1 0`.

Write the function `bestPlan(n, roads)` (in Python and C: `best_plan`). Each road is `u v w s`.
