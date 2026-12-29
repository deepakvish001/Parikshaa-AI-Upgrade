A test stand has `n` joints and `m` pipes, each connecting two joints. A pipe may join a joint to itself, and two joints may have several pipes.

**Exactly one pipe will be capped**, and a crawler must check all the others in **one run**. It starts at any joint, moves through pipes, passes through every uncapped pipe exactly once, and may stop at any joint. It never enters the capped pipe. Joints touched by no uncapped pipe need not be visited.

**Find every pipe that can be the capped one.** If no pipe is left to check, the run counts as done.

Write the function `cappablePipes(n, pipes)` (in Python and C: `cappable_pipes`) that returns the numbers of these pipes in increasing order. Pipes are numbered from `1` in input order.
