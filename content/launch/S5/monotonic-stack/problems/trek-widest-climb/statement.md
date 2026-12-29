You are given trek altitudes `a[1], ..., a[n]` in walking order. A **climb** is a pair `i < j` with `a[i] ≤ a[j]`; what happens between them does not matter. Its **width** is `j − i`.

**For each trek, print the width of the widest climb**, or 0 if there is no climb.

Write the function `widestClimb(a)` (in Python and C: `widest_climb`) that returns this width for one trek. An end at exactly the same altitude as the start counts. Checking every pair is too slow for `10^5` checkpoints: use a stack.
