Your release robot thinks in UTC. The metro thinks in its own clock: machines may be touched only at night, after the last train and before the first. Last month the robot started an update at ten past six in the morning by the metro's clock, and four hundred people stood before dark screens.

**Write `next_start(now, minutes, metro)`**: the earliest moment, not before `now`, at which an update that takes `minutes` minutes can start so that all of it lies **inside one night's window**.

- `now` is a UTC time like `"2026-12-29T18:40"`. Return a UTC time in the same form.
- `metro["ahead"]`: how many minutes the metro's clock is ahead of UTC. It may be negative, and it is the same all year.
- `metro["nights"]`: for a weekday (`"mon"`, `"tue"`, `"wed"`, `"thu"`, `"fri"`, `"sat"`, `"sun"`) the window that **begins** on that day, as `[from, until]` by the metro's clock, like `["23:50", "04:40"]`. If `until` is not later on the clock than `from`, the window ends on the next day. A weekday that is not there has no window.
- `metro["no_work"]`: dates by the metro's clock, like `"2026-12-31"`. A window that begins on such a date does not count, even the part of it after midnight.

An update that ends exactly at `until` is fine. If `now` is already inside a window and the rest of it is long enough, start now. Two windows are never joined into one, even if they touch.

If no window of the week is long enough, return `None`.
