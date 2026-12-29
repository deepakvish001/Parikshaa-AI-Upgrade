Choose an order to train `n` developers, numbered `0` to `n-1`, so that the sum of pull request merge days is as small as possible.

- Developers are trained **one at a time**, without breaks, starting on day 0. Training developer `i` takes `d_i` days.
- Developer `i` can start only after all their mentors are trained. Mentors are the bitmask `g_i` (bit `j` set means developer `j` is a mentor). A mentor always has a smaller number.
- There are `m` pull requests. Request `t` has a bitmask `r_t` of allowed reviewers and `need_t`, which is 1 or 2.
- It is **merged on the day when the `need_t`-th developer of `r_t` finishes training**.

**Print the smallest possible sum of merge days, following the mentor rule.**

Write the function `minTotalDays(d, g, need, r)` (in Python and C: `min_total_days`).
