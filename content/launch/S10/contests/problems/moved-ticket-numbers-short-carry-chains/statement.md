Count the numbers in a range for which adding `k` never makes a long run of carries.

- Every old ticket number `x` becomes `x + k`.
- The addition is done in columns, from the last digit to the first, as by hand.
- A column **carries** if its two digits plus the incoming carry make `10` or more. Missing digits of the shorter number are zeros.
- A ticket is **safe** if adding `k` never makes **more than `c` columns in a row** carry.

**Count the safe tickets with numbers from `l` to `r`**, both included.

Write the function `safeTickets(l, r, k, c)` (in Python and C: `safe_tickets`) that returns this count.
