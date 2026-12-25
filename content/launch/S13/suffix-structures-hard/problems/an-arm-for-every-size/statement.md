A bead laboratory has a master strand `s`. A machine cuts **pieces** from copies of it: a piece is any run of one or more consecutive beads of `s`. There are as many copies as needed, so the same piece can be used many times.

A robot arm picks up pieces and glues them end to end, from left to right, to build a design strand `t` of `m` beads. Pieces are never turned round and never overlap. An arm of size `L` can only lift pieces of **at most** `L` beads.

The laboratory has not bought the arm yet. **For every size `L = 1, 2, ..., m`, find the smallest number of pieces with which an arm of size `L` can build exactly `t`.** If an arm cannot build `t`, its number is `-1`.

Write the function `armPlan(s, t)` (in Python and C: `arm_plan`) that returns the `m` numbers in order.
