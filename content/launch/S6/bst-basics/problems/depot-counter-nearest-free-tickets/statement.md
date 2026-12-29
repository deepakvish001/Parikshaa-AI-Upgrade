**For every number `x` asked, print the largest ticket number not above `x` and the smallest one not below `x`.** Use `-1` for a side that has no ticket.

- The unsold ticket numbers are kept in a tree: below every ticket, the **left** side has only smaller numbers and the **right** side only larger ones. All are different.
- A ticket equal to `x` is both answers.
- Asking does not remove any ticket.

Write `nearTickets(n, val, left, right, x)` (in Python and C: `near_tickets`) that returns the two numbers for one passenger.
