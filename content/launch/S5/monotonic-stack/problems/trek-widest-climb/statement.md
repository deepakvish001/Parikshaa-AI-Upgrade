The Class 10 trekking camp walks the Triund trail. The guide, Pema didi, writes down the altitude at every checkpoint in walking order: `a[1], ..., a[n]`.

A **climb** is a pair of checkpoints `i < j` where the later checkpoint is **at least as high** as the earlier one: `a[i] ≤ a[j]`. The path between them may go up and down in any way; only the two ends matter. The **width** of the climb is `j − i`, the number of steps between the two checkpoints.

**For each trek, print the width of the widest climb.** If the trek has no climb at all, print 0.

Write the function `widestClimb(a)` (in Python and C: `widest_climb`) that returns this width for one trek. An end at exactly the same altitude as the start counts. Checking every pair is too slow for `10^5` checkpoints; use a stack.
