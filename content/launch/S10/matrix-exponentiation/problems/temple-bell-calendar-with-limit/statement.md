The priest of a village temple is making a calendar for the next `n` days. On every day the big bell is either **rung** or **kept silent**.

The elders have one rule: **among any `k` days in a row, the bell may be rung on at most `m` days.** When `n` is smaller than `k`, the whole calendar of `n` days may have at most `m` ringing days.

**Count the calendars that obey the rule, modulo `1000000007`.** Two calendars are different if at least one day differs.

Write the function `countCalendars(n, k, m)` (in Python and C: `count_calendars`) that returns the count.
