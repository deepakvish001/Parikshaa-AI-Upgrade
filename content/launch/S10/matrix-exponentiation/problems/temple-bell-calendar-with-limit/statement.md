Count the calendars of `n` days in which every `k` days in a row have at most `m` ringing days.

On every day the bell is either **rung** or **kept silent**.

**Among any `k` days in a row, the bell may be rung on at most `m` days.** When `n` is smaller than `k`, the whole calendar of `n` days may have at most `m` ringing days.

**Return the number of such calendars modulo `1000000007`.** Two calendars are different if at least one day differs.

Write the function `countCalendars(n, k, m)` (in Python and C: `count_calendars`).
