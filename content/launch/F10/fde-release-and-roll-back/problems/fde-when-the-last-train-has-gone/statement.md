Find the earliest time at which an update can start and still end inside one night's window.

A metro lets you touch its machines only between the last train and the first. The release robot thinks in UTC, not in the metro's clock, and once started an update in the morning.

**Write `next_start(now, minutes, metro)`.** The update takes `minutes` minutes, may not start before `now`, and must lie completely **inside one night's window**.

- `now`: a UTC time like `"2026-12-29T18:40"`.
- `metro["ahead"]`: how many minutes the metro's clock is ahead of UTC. It may be negative, and is the same all year.
- `metro["nights"]`: for a weekday (`"mon"`, `"tue"`, `"wed"`, `"thu"`, `"fri"`, `"sat"`, `"sun"`) the window that **begins** on that day, as `[from, until]` by the metro's clock, like `["23:50", "04:40"]`. If `until` is not later on the clock than `from`, the window ends on the next day. A weekday that is not there has no window.
- `metro["no_work"]`: dates by the metro's clock, like `"2026-12-31"`. A window that begins on such a date does not count, not even its part after midnight.

An update that ends exactly at `until` is fine. If `now` is inside a window and the rest of it is long enough, start now. Never join two windows, even if they touch.

**Return the UTC time in the same form as `now`**, or `None` if no window of the week is long enough.
