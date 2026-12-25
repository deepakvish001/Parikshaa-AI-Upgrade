`n` post offices stand in a row along one road. On election night office `i` receives `x[i]` postal ballots, and it has `w[i]` clerks. One clerk sorts one ballot in one minute.

Before work starts, the ballots of office `i` can be split in any way among office `i - 1`, office `i` and office `i + 1` (only offices that exist). A ballot cannot travel further, and it moves only once. The vans take no time. Then all clerks start together and work in parallel.

**Find the smallest whole number of minutes `T` in which all ballots can be sorted, if the split is chosen well.**

Write the function `leastMinutes(n, x, w)` (in Python and C: `least_minutes`) that returns `T`, or `-1` if the ballots can never all be sorted.
