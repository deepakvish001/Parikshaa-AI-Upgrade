Find all windows in which two offices are both free for at least `need` minutes. **Write `common_windows(offices, first, last, need)`.**

Ms. Shirin's firm has offices in Pune and Muscat. Each writes its calendar in its own clock, and their weekends differ. Later the function is used for other pairs too.

**`offices`** holds two dicts:

- `offset`: how far the office's clock is ahead of UTC, like `"+05:30"`. `"-03:30"` is three and a half hours **behind**. The clocks do not change in these weeks.
- `opens`, `closes`: local times like `"09:30"`, the same on each working day; both on the same day.
- `off`: the weekly days off, like `["Fri", "Sat"]`; `holidays`: a list of dates.
- `busy`: entries with `from` and `to`, local times like `"2026-03-12 14:00"`, and `state`: `fixed`, `maybe` or `cancelled`.

**The rules**

1. An office is free when it is open and no entry keeps it busy. A cancelled entry keeps nobody busy; a `maybe` does.
2. Busy entries come in any order. They can overlap, lie one inside the other, or go on for several days.
3. Look at each office's **own local dates** from `first` to `last`, both included. Days off and holidays are local dates too.

**Return the windows** in which both are free without a break for at least `need` minutes, in order of time. Each is `[from, to]` in **UTC**, written like the busy times. Give the whole window, not a piece of `need` minutes.
