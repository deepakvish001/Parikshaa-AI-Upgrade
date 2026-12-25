A district has `n` post offices. Office `1` is the head office. Every office sends the mail bags on to at most two offices below it, a **left** one and a **right** one, and every office other than `1` gets its bags from exactly one office.

The **depth** of an office is the number of hand-overs from office `1` to it. The **farthest** offices are all the offices with the largest depth. An office **covers** another one if the other one is itself or lies anywhere below it.

**Find the office with the largest depth that covers all the farthest offices, and also the depth of the farthest offices.**

Write the function `lowestOffice(n, left, right)` (in Python and C: `lowest_office`) that returns the office and that depth.
