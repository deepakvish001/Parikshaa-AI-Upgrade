A pipe has `n` joints, numbered `1` to `n` from the top. Exactly one joint is blocked. The only question is: **is the blocked joint at joint `x` or above?** Any `x` may be picked, and the next pick may depend on earlier answers.

Joint `i` was the blocked one `w[i]` times. A plan is fixed before starting. Its **bill** is the sum, over all joints `i`, of `w[i]` times the number of questions it asks when joint `i` is blocked. It stops only when the joint is known.

The plan may **never** ask more than `h` questions, whichever joint is blocked.

**Find the smallest possible bill**, or `-1` if no plan can respect the limit.

Write the function `leastChecks(n, h, w)` (in Python and C: `least_checks`) that returns it.
