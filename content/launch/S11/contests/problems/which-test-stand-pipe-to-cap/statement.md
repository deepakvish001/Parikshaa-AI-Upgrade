A rocket test stand has `n` joints and `m` pipes. Each pipe connects two joints. A pipe may connect a joint to itself, and two joints may have several pipes between them.

Before the next firing, **exactly one pipe will be capped**, and a camera crawler must check all the other pipes in **one run**. The crawler starts at any joint, moves through pipes from joint to joint, passes through every uncapped pipe exactly once, and may stop at any joint. It can never enter the capped pipe. Joints do not have to be visited if no uncapped pipe touches them.

**Find every pipe that can be the capped one.** If no pipe is left to check, the run counts as done.

Write the function `cappablePipes(n, pipes)` (in Python and C: `cappable_pipes`) that returns the numbers of these pipes in increasing order. Pipes are numbered from `1` in input order.
