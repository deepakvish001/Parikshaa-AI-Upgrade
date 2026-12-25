A borewell pipe has `n` joints, numbered `1` to `n` from the top. Exactly one joint is blocked. The plumber can ask the camera one kind of question: **is the blocked joint at joint `x` or above?** He may pick any `x`, and his next pick may depend on the earlier answers.

Old records say that joint `i` was the blocked one `w[i]` times. The plumber writes down a plan before he starts. The **bill** of a plan is the sum, over all joints `i`, of `w[i]` times the number of questions the plan asks when joint `i` is the blocked one. The plan must stop only when the joint is known.

The light lasts for only `h` questions, so the plan may **never** ask more than `h` questions, whichever joint is blocked.

**Find the smallest possible bill**, or `-1` if no plan can respect the limit.

Write the function `leastChecks(n, h, w)` (in Python and C: `least_checks`) that returns it.
