A tailor's shop books pickups at night. During the day the courier answers "come back in 120 seconds". At night its desk is closed, and the same header holds a date. The shop's program crashed on the date. A quick repair used the shop's computer clock, which is seven minutes slow, and the program came back at the wrong time.

**Write `wait_seconds(headers, now)`.** `headers` is a dict of text with small letters in its names; `now` is the shop's own clock, in whole seconds since 1970-01-01 00:00:00 UTC. Return how many seconds to wait.

Look at `headers["retry-after"]`, without the spaces around it:

- **Only digits 0 to 9**: that many seconds.
- **A date** like `Tue, 29 Dec 2026 09:00:00 GMT`: the seconds from the courier's time now until that date. The courier's time now is the header `date`, written in the same form. If there is no `date`, use `now`. If the date has passed already, return `0`.
- **Missing, or anything else**, also a date that does not exist: return `None`. Then the caller uses its own waits.
