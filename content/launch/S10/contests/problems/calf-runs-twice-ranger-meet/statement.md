Two walkers move on one-way trails, one at single speed and one at double speed. Find the first minute when they are together.

- There are `n` clearings. From clearing `i` exactly one one-way trail leads to clearing `to[i]` (it may lead back to `i`).
- Both start at minute `0`. Every minute the ranger walks **one** trail, and the elephant calf runs **two** trails, one after the other.
- They meet only at the end of a whole minute (or at minute `0`). Passing a clearing in the middle of a minute does not count.

You get `q` separate questions: the ranger starts at clearing `a` and the calf at clearing `b`. **Find the first minute `t ≥ 0` at which both are in the same clearing, or `-1` if that never happens.**

Write the function `firstMeet(n, to, queries)` (in Python and C: `first_meet`) that returns one answer for every question.
