**Find the largest total income from scheduling visitor groups on `m` days.** Each day hosts **at most one** group. There are `n` groups, and each comes at most once.

- Group `i` can come on any one of the days `1, 2, ..., d_i`, and then pays `w_i` rupees.
- For day `t`, a grant of `b_t` rupees is paid, only if some group visits on day `t`.

So a visit of group `i` on day `t` brings `w_i + b_t` rupees. You choose which groups come, and on which days.

Write `bestSeason(m, b, d, w)` (in Python and C: `best_season`) that returns this number.
