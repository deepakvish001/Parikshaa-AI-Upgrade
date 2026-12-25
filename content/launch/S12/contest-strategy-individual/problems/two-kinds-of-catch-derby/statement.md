A fishing derby lasts `T` minutes and is scored like a team contest. There are `n` marked fish. A small one (`kind` 1) takes exactly `a` minutes to land, a big one (`kind` 2) takes exactly `b` minutes, with `a < b`. You land fish one after another, with no gaps.

For each fish you know `slips[i]`, the number of times the line will slip. A landed fish adds to your penalty **the minute it is landed plus `20 · slips[i]`**. Fish you do not land add nothing.

**Land as many fish as possible. Among all plans with that many, make the penalty as small as possible.** Print the number of fish and the penalty.

Write the function `derbyPlan(T, a, b, kind, slips)` (in Python and C: `derby_plan`).
