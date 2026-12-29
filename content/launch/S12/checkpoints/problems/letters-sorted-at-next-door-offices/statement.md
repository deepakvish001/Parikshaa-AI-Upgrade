**Find the smallest whole number of minutes `T` in which all ballots can be sorted, if they are split well. Return `-1` if they can never all be sorted.**

- There are `n` post offices in a row. Office `i` receives `x[i]` ballots and has `w[i]` clerks.
- One clerk sorts one ballot in one minute.
- Before work starts, the ballots of office `i` can be split in any way among office `i - 1`, office `i` and office `i + 1` (only offices that exist).
- A ballot cannot travel further, and it moves only once. Moving takes no time.
- Then all clerks start together and work in parallel.

Write the function `leastMinutes(n, x, w)` (in Python and C: `least_minutes`) that returns `T` or `-1`.
