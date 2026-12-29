**Add up the total bright time, in seconds, over every possible choice of `k` diyas, modulo `1000000007`.**

- There are `n` diyas. Diya `i` burns from moment `l[i]` to moment `r[i]`, that is, for `r[i] - l[i]` seconds.
- You choose **exactly `k`** of them.
- A moment is **bright** if **at least two** of the chosen diyas are burning then.
- Diyas with the same times are still different diyas.

Write the function `totalBright(k, l, r)` (in Python and C: `total_bright`) that returns this sum.
