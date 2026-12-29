Choose nodes of a tree with the largest total, never a node together with its parent.

Guest `1` is the root. Every other guest `i` was invited by one guest, `inviter[i]`. Guest `i` adds `joy[i]` to the stage, and `joy[i]` can be negative.

**A guest and their own inviter cannot both sit on the stage.** You may choose any number of guests, even none.

**Return the largest total joy of the stage.**

Write the function `bestStage(n, inviter, joy)` (in Python and C: `best_stage`) that returns this total.
