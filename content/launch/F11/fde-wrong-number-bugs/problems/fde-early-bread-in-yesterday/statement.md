Find and repair the bug in `daily_report`, which gives the bills of one bakery branch day by day.

**What the customer saw.** "On Monday the first bread is sold at five in the morning. Your report puts that money under Sunday, although the column beside it says `05:05`. The first and the last day never agree with our tills, and some bills of the first morning are missing."

**`daily_report(store, branch, first, last)` should** work like this. `branch` is a dict:

- `clock`: how many minutes the branch's wall clock is **ahead of UTC**: 330 in Kolkata, 240 in Dubai, below zero in the west. It is the same all year.
- `day_starts`: how many minutes after midnight, on the wall clock, the working day begins. Some branches sell until two at night.

A **working day** begins at `day_starts` on the wall clock and ends just before the next one begins. Its date is the one on which it begins.

`store.bills(name, start, end)` returns the bills of a branch with `start <= at < end`, in the order of time, each a dict with `at` and `paise`. `at`, `start` and `end` are text **in UTC**, such as `"2026-03-15T23:35:00Z"`.

**Return a list** with a dict for every working day from `first` to `last`, both included, in order, also for days without a bill: `day`; `bills`, how many; `paise`, their sum; and `opened`, the wall clock time of the day's first bill as `"HH:MM"`, or `None`.

`read`, `stamp` and `wall_time` are right.
