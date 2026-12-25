A forest has `n` clearings. From each clearing exactly one one-way trail starts: from clearing `i` it leads to clearing `to[i]` (it may lead back to `i` itself).

A ranger and an elephant calf start walking at minute `0`. Every minute the ranger walks along **one** trail, and the calf runs along **two** trails, one after the other. They only notice each other at the end of a whole minute (or at minute `0`): passing a clearing in the middle of a minute does not count.

You get `q` questions. In each, the ranger starts at clearing `a` and the calf at clearing `b`. **Find the first minute `t ≥ 0` at which both are in the same clearing, or `-1` if that never happens.** Each question is separate.

Write the function `firstMeet(n, to, queries)` (in Python and C: `first_meet`) that returns one answer for every question.
