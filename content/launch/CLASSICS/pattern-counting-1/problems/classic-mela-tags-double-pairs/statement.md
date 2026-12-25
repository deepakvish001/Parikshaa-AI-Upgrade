At the Dussehra mela, a game stall has `n` tags in a box. Each tag shows an integer, which may be negative or zero, and the same integer may be on many tags.

A **good pair** is two tags where the number on one is exactly double the number on the other. For example `3` and `6`, `-3` and `-6`, or `0` and `0`. A player wins if **all** the tags can be split into good pairs, with every tag in exactly one pair.

**Decide whether the player can win.**

Write the function `canPairAll(tags)` (in Python and C: `can_pair_all`) that returns true if it can be done.
