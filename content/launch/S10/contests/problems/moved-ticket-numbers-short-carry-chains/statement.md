An IT helpdesk is moving to new software. Every old ticket number `x` becomes `x + k`. The old server does this addition in columns, from the last digit to the first, just as we do by hand. A column **carries** if its two digits plus the carry coming in make `10` or more. The missing digits of a shorter number are zeros.

The server hangs if **more than `c` columns in a row** carry. A ticket is **safe** if adding `k` to it never makes such a run.

**Count the safe tickets with numbers from `l` to `r`**, both included.

Write the function `safeTickets(l, r, k, c)` (in Python and C: `safe_tickets`) that returns this count.
