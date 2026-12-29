Find the smallest day number by which all `n` features, numbered `1` to `n`, can be live.

- Feature `i` needs `hours[i]` hours of testing. It is tested and released on **one single day**; its hours cannot be split.
- Days are `1, 2, 3, ...`. The tester's hours repeat weekly: `cap[0]` on day `1`, `cap[1]` on day `2`, ..., `cap[6]` on day `7`, then `cap[0]` on day `8`, and so on.
- The hours of the features released on one day add up to at most that day's hours. Unused hours are lost, and a day may release nothing.
- A pair `a b` means `a` must go live **before** `b`. Releases on one day happen one after another, so `a` and `b` may share a day.

You choose the order and the days. **Return that smallest day.**

Write the function `releaseDay(n, cap, hours, before)` (in Python and C: `release_day`). `before` is the list of pairs.
