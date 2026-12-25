A city has `n` crossings and `m` roads. Every road joins two different crossings. The roads are numbered from `1` to `m` in the order they were built. Two crossings may be joined by more than one road.

A minister plans `q` visits. On one visit he drives only on the roads with numbers from `l` to `r`. Each of these roads needs a policeman at **exactly one** of its two ends. With no policeman nobody watches the road, and with one at both ends they quarrel.

One policeman stands at a crossing and watches every road that meets there. Crossing `i` costs `w_i` rupees for a visit if a policeman stands there. Roads outside `l` to `r` have no rule on this visit.

**For each visit, find the smallest total cost, or say that it cannot be done.** The visits are separate: each one starts with no policemen.

Write the function `guardCosts(n, pay, roads, visits)` (in Python and C: `guard_costs`) that returns the answers in order.
