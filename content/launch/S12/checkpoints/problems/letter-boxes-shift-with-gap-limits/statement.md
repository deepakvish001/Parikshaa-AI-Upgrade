**Choose an integer mark for every letter box so that the gap rule holds and the total cost, the sum of `w[i] · |x[i] − a[i]|`, is as small as possible. Return that smallest cost.**

- There are `n` boxes along a straight highway, numbered in order. Marks are integers and may be negative.
- Box `i` is wanted at mark `a[i]`. Moving it away from there costs `w[i]` rupees per mark.
- If box `i` is at mark `x[i]`, box `i + 1` must be at a mark `x[i+1]` with `l[i] ≤ x[i+1] − x[i] ≤ r[i]`.

Write the function `cheapestShift(a, w, l, r)` (in Python and C: `cheapest_shift`) that returns the cost.
