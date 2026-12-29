**For every size `L = 1, 2, ..., m`, find the fewest pieces of at most `L` beads that build exactly `t`, or `-1`.** A **piece** is any run of one or more consecutive beads of the master strand `s`. There are unlimited copies, so a piece may be reused.

Pieces are glued end to end, left to right, into `t` of `m` beads. They are never turned round and never overlap.

Write `armPlan(s, t)` (in Python and C: `arm_plan`) that returns the `m` numbers in order.
