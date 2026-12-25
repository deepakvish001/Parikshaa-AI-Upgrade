A cricket academy has `c` practice nets, all alike. A player books a net with a **priority** `pr` from `1` to `3` (`3` is the highest). A net given to a booking is first only **held**: the player must pay within `h` minutes, or the hold expires.

**Write the class `Academy`, which carries out the commands below and returns the reply to each one.** The starter's `main` reads the commands, calls your class and prints every reply. Every command carries its time `t`; times never go down.

A booking is always in one of these states: `HELD`, `PAID`, `WAITING`, `EXPIRED`, `BUMPED`, `CANCELLED`. A net is taken while its booking is `HELD` or `PAID`.

| Command | What it does | Reply | Errors |
|---|---|---|---|
| `BOOK t id pr` | new booking `id` with priority `pr` | `HELD`, `HELD BUMPED x` or `WAITING` | `ERR DUPLICATE` if `id` was booked before |
| `PAY t id` | a `HELD` booking becomes `PAID` | `OK` | `ERR NO_BOOKING`, `ERR NOT_HELD` |
| `CANCEL t id` | a `HELD`, `PAID` or `WAITING` booking becomes `CANCELLED` | `OK` | `ERR NO_BOOKING`, `ERR NOT_ACTIVE` |
| `STATUS t id` | shows the state | the state's word | `ERR NO_BOOKING` |
| `REPORT t` | counts all bookings by state | five numbers: held, paid, waiting, expired, bumped | |

**How a new booking gets a net** (the first rule that applies):

1. If a net is free, the booking is held: `HELD`.
2. Else, if some `HELD` booking has a priority **lower** than `pr`, one of them is bumped: it becomes `BUMPED` and the new booking is held on its net. Take the lowest priority; among those, the hold that began **last**; if they began at the same minute, the one that became `HELD` later in the order of events. Reply `HELD BUMPED x`, where `x` is the bumped booking. A `PAID` booking is never bumped.
3. Else the booking joins the waitlist: `WAITING`.

**How a net is filled again.** When a net becomes free (a hold expires, or a `HELD` or `PAID` booking is cancelled), it goes at once to the waiting booking with the highest priority; among equals, the one booked first. That booking becomes `HELD` **at that moment**. A bumped or expired booking never comes back.

**Expiry.** A hold that began at time `s` expires at time `s + h`: a command at time `t ≥ s + h` already sees it as expired. Before each command, handle all expiries up to `t`, **one at a time, earliest first** (equal times: the hold that began to be held first). A booking held from the waitlist at time `s + h` can itself expire before the same command runs.
