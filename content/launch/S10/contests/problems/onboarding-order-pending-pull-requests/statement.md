A software office has `n` developers, numbered `0` to `n-1`, who must be trained as code reviewers. Training is done **one developer at a time**, and training developer `i` takes `d_i` days. It starts on day 0 and there are no breaks.

Some developers have **mentors**: developer `i` can start only after all their mentors are trained. The mentors are given as a bitmask `g_i` (bit `j` set means developer `j` is a mentor). A mentor always has a smaller number than the developer.

There are `m` pull requests waiting. Pull request `t` has a bitmask `r_t` of the developers who may review it, and a number `need_t`, which is 1 or 2. It is **merged on the day when the `need_t`-th developer of `r_t` finishes training**.

**Choose a training order that follows the mentor rule and makes the sum of the merge days of all pull requests as small as possible. Print that sum.**

Write the function `minTotalDays(d, g, need, r)` (in Python and C: `min_total_days`).
