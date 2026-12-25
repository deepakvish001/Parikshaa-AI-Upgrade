An apple orchard in Kotgarh is open for `m` days. On each day it can host **at most one** group of visitors. There are `n` groups, and each group comes at most once.

- Group `i` can come on any one of the days `1, 2, ..., d_i`, and then pays `w_i` rupees.
- For day `t`, the tourism office pays the orchard a grant of `b_t` rupees, but only if some group visits on day `t`.

So a visit of group `i` on day `t` brings `w_i + b_t` rupees. The owner decides which groups come, and on which days.

**Find the largest total income of the season.**

Write the function `bestSeason(m, b, d, w)` (in Python and C: `best_season`) that returns this number.
