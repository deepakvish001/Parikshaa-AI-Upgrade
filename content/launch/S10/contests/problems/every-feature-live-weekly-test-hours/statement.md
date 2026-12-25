An app startup has `n` new features, numbered `1` to `n`. Before feature `i` goes live, the tester spends `hours[i]` hours on it. A feature is tested and released on **one single day**; its hours cannot be split.

Days are numbered `1, 2, 3, ...`. The tester's hours repeat every week: `cap[0]` hours on day `1`, `cap[1]` on day `2`, ..., `cap[6]` on day `7`, then `cap[0]` again on day `8`, and so on. The hours of all features released on one day must add up to at most that day's hours. Unused hours are lost, and a day may release nothing.

Some features depend on others. A pair `a b` means: `a` must go live **before** `b`. Releases on one day happen one after another, so `a` and `b` may share a day.

You choose the order and the days. **Find the smallest day number by which all features can be live.**

Write the function `releaseDay(n, cap, hours, before)` (in Python and C: `release_day`) that returns this day. `before` is the list of pairs.
