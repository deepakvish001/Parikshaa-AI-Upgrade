A bus depot counter keeps its unsold ticket numbers in a tree: below every ticket, the **left** side has only smaller numbers and the **right** side only larger ones. All numbers are different.

Each passenger asks for a number `x`. The counter offers two tickets: the **largest number not above `x`** and the **smallest number not below `x`**. A ticket equal to `x` is both. Asking does not remove any ticket.

**For every `x`, print these two numbers, with `-1` for a side that has no ticket.**

Write the function `nearTickets(n, val, left, right, x)` (in Python and C: `near_tickets`) that returns the two numbers for one passenger.
