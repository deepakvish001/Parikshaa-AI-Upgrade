An office app notes the minute at which each employee first punches in. Every morning the sheet is wiped. The office has up to a million employee ids, and the test days can be very short and very many.

**Build the class `AttendanceSheet`.**

- `punch(id, minute)` records the punch. Only the **first** punch of the day counts. It returns the minute that is recorded for `id` today.
- `when(id)` returns today's recorded minute, or `-1` if `id` has not punched today.
- `present()` returns how many employees punched today.
- `newDay()` wipes the whole sheet. It returns nothing.

In Python and C the last one is `new_day`. The constructor takes nothing. The program prints what `punch`, `when` and `present` return.
