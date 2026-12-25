There are `n` police posts along a straight road. Post `i` is at kilometre `x_i` and holds `w_i` boxes of seized goods. Some posts have a **strong room** (`f_i = 1`).

The inspector wants to clear **a run of consecutive posts** by moving all their boxes into **one strong room**. The strong room may be at any post that has one, **inside the run or outside it**. Moving one box by one kilometre costs 1 rupee. The budget is `B` rupees.

**Find the largest number of posts in a run that can be cleared, and the first post of that run.** If several longest runs exist, take the one that starts earliest. At least one post has a strong room.

Write the function `longestRun(B, x, w, f)` (in Python and C: `longest_run`) that returns the length and the start.
