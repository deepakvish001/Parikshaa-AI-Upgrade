Decide whether a feature flag is on at a moment, and when it will next change by itself.

By law a hospital chain must print a new bill from the first of the month. The program is installed weeks before, and a **flag** turns the bill on. Last time it used the server's clock, which runs on UTC, and Salem printed old bills until half past five in the morning.

**Write `flag_state(flag, hospital, now)`.** `hospital` has `name` and `offset`, the minutes by which its clock is ahead of UTC (Salem 330). `now` is the time in UTC, such as `"2026-03-31 18:30"`. `flag` has:

- `force`: a dict from hospital names to `true` or `false`, set by hand in an emergency.
- `only`: the list of hospitals that the flag is for, or `null` for all.
- `from`: the first day on, or `null` when it is not decided.
- `own_from`: a dict from hospital names to another first day (or `null`), used there instead of `from`.
- `until`: the **last day on**, or `null` for no end.

Decide in this order:

1. A hospital in `force` has that value, whatever the rest says. Nothing changes by itself.
2. A hospital that is not in `only` is off for good.
3. Otherwise the flag is on from 00:00 of its first day to the end of the day `until`, **both by the hospital's own clock**. It is off for good without a first day, or when `until` lies before the first day.

**Return `{"on": …, "next": …}`**: whether the flag is on at `now`, and the next moment **after** `now` at which it changes by itself, in UTC and written like `now`, or `null` if it never will.
