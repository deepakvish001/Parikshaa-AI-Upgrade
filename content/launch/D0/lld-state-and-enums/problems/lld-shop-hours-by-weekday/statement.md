**Write the enum `Day` and the class `Shop`**: each day knows its own hours, and a shop only adds its holidays.

All the shops of a market have the same hours. `opens` is the first open hour, `closes` is the hour at which the shutter is down again:

- `MON`, `TUE`, `THU`: 9 to 20
- `WED`: 9 to 14
- `FRI`: 9 to 21
- `SAT`: 10 to 22
- `SUN`: closed, both numbers are `0`

`Day` has the seven constants from `MON` to `SUN`, with these methods:

- `opens()`, `closes()`
- `hoursOpen()`: how many hours it is open
- `isOpenAt(hour)`: true from `opens` on and before `closes`
- `next()`: the day after; after `SUN` comes `MON`

`Shop()` has no holiday at first:

- `holiday(day)`: **this shop** stays shut on that weekday, every week. A second call for the same day changes nothing.
- `isOpen(day, hour)`: is this shop open?
- `hoursAWeek()`: its open hours in one week
- `waitFrom(day, hour)`: how many hours from then until it is open; `0` if it is open, `-1` if it never opens.

The program asks a `Day` for its hours also after some shop took a holiday: they are the market's and stay the same.

In C++ and JavaScript `Day` is a class with `name()` and a static `all()`, the seven days from `MON` on.

In Python the methods are `hours_open`, `is_open_at`, `is_open`, `hours_a_week` and `wait_from`. Two constants of a Python `Enum` with equal values become one, so give each its number too.
