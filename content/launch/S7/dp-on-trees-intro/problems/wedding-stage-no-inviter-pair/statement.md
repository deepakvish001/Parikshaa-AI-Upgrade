Meera chooses who will sit on the stage at her wedding. Guest `1` is her grandmother. Every other guest `i` was invited by one guest, `inviter[i]`. Guest `i` adds `joy[i]` to the mood of the stage, and `joy[i]` can be negative.

Guests are shy in front of the person who invited them. So **a guest and their own inviter cannot both sit on the stage**. You may choose any number of guests, even none.

**Find the largest total joy of the stage.**

Write the function `bestStage(n, inviter, joy)` (in Python and C: `best_stage`) that returns this total.
