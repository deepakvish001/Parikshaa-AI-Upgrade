A post office has `n` letter boxes along a straight highway, numbered in order. Marks on the highway are integers, and they may be negative. The villagers would like box `i` at mark `a[i]`. Moving it away from that wish costs `w[i]` rupees per mark.

The mail van needs a rule between neighbours: if box `i` is put at mark `x[i]`, then box `i + 1` must be put at a mark `x[i+1]` with `l[i] ≤ x[i+1] − x[i] ≤ r[i]`. All marks are integers.

**Choose a mark for every box so that the rule holds and the total cost, the sum of `w[i] · |x[i] − a[i]|`, is as small as possible. Find that smallest cost.**

Write the function `cheapestShift(a, w, l, r)` (in Python and C: `cheapest_shift`) that returns the cost.
