Read the courier's Retry-After header and find how many seconds to wait.

A tailor's shop books pickups at night. By day the courier answers "come back in 120 seconds"; at night the same header holds a date, and the shop's program crashed on it. The shop's own clock is seven minutes slow, so it cannot be trusted either.

**Write `wait_seconds(headers, now)`.**

- `headers`: a dict of text, with small letters in its names.
- `now`: the shop's own clock, in whole seconds since 1970-01-01 00:00:00 UTC.

Take `headers["retry-after"]` without the spaces around it. **Return the seconds to wait:**

- **Only digits 0 to 9**: that many seconds.
- **A date** like `Tue, 29 Dec 2026 09:00:00 GMT`: the seconds from the courier's time now until that date. The courier's time now is the header `date`, written in the same form. If there is no `date`, use `now`. If the date has already passed, return `0`.
- **Missing, or anything else**, also a date that does not exist: return `None`. The caller then uses its own waits.
