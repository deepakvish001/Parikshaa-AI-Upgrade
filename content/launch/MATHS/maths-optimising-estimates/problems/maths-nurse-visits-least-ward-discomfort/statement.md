A hospital has `n` wards. Ward `i` has `d[i]` patients waiting and a weight `a[i]`. The night head can give `B` extra nurse visits, and each visit looks after exactly one waiting patient. If `r` patients of ward `i` are still waiting, the ward's discomfort is `a[i] · r · r`.

**Share the visits so that the total discomfort of all wards is as small as possible, and give that total.** Visits may be left unused.

Write the function `leastDiscomfort(B, a, d)` (in Python and C: `least_discomfort`) that returns it.
