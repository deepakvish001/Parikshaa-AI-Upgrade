A hospital's X-ray room is open from minute `start` to minute `end`. There are `n` bookings. Booking `i` keeps the room busy from `l` to `r`. Bookings may overlap, sit inside one another, or lie partly or fully outside the open hours. Only time inside the open hours matters.

**Find the total free minutes during open hours, and the length of the longest unbroken free stretch.**

Write the function `freeTime(start, end, bookings)` (in Python and C: `free_time`) that returns these two numbers.
