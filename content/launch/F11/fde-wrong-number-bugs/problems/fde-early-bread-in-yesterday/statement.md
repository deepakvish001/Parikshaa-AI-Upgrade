A bakery chain with branches in several countries gets a report from you: the bills of each branch, day by day. The bills of all branches lie in one store.

**What the customer saw.** "On Monday the first bread is sold at five in the morning. In your report that money stands under Sunday, although the column beside it says `05:05`. In the middle of a month nobody notices. But the first and the last day never agree with our tills, and some bills of the first morning are not there at all."

**`daily_report(store, branch, first, last)` should** work like this. `branch` is a dict:

- `clock`: how many minutes the wall clock of the branch is **ahead of UTC**: 330 in Kolkata, 240 in Dubai, below zero in the west. It is the same all year.
- `day_starts`: how many minutes after midnight, on the wall clock, the working day begins. Some branches sell until two at night, and those bills belong to the evening before.

A **working day** begins at `day_starts` on the branch's wall clock and ends just before the next one begins. It has the date on which it begins.

`store.bills(name, start, end)` returns the bills of a branch with `start <= at < end`, in the order of time. Each is a dict with `at` and `paise`. `at`, `start` and `end` are text **in UTC**, such as `"2026-03-15T23:35:00Z"`.

Return a list with a dict for every working day from the date `first` to the date `last`, both included, in order, also for days without a bill: `day`; `bills`, how many; `paise`, their sum; and `opened`, the time of the day's first bill on the wall clock as `"HH:MM"`, or `None`.

`read`, `stamp` and `wall_time` in the program are right. The program runs. **Find what is wrong and repair `daily_report`.**
