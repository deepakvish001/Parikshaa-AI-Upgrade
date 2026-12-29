Build a booking system for `c` identical practice nets. **Write the class `Academy`, which carries out the commands below and returns the reply to each one.** The starter's `main` reads the commands, calls your class and prints every reply. Every command carries its time `t`; times never go down.

A booking has a **priority** `pr` from `1` to `3` (`3` is the highest) and is always in one state: `HELD`, `PAID`, `WAITING`, `EXPIRED`, `BUMPED`, `CANCELLED`. A net is taken while its booking is `HELD` or `PAID`. A new net is only **held**: it must be paid within `h` minutes.

| Command | What it does | Reply | Errors |
|---|---|---|---|
| `BOOK t id pr` | new booking `id` with priority `pr` | `HELD`, `HELD BUMPED x` or `WAITING` | `ERR DUPLICATE` if `id` was booked before |
| `PAY t id` | a `HELD` booking becomes `PAID` | `OK` | `ERR NO_BOOKING`, `ERR NOT_HELD` |
| `CANCEL t id` | a `HELD`, `PAID` or `WAITING` booking becomes `CANCELLED` | `OK` | `ERR NO_BOOKING`, `ERR NOT_ACTIVE` |
| `STATUS t id` | shows the state | the state's word | `ERR NO_BOOKING` |
| `REPORT t` | counts all bookings by state | five numbers: held, paid, waiting, expired, bumped | |

**A new booking** (the first rule that applies):

1. A net is free: it is `HELD`.
2. Else, if a `HELD` booking has priority **lower** than `pr`, one becomes `BUMPED` and the new one is held on its net. Take the lowest priority; among those, the hold that began **last**; same minute: the one that became `HELD` later in event order. Reply `HELD BUMPED x` (`x` is the bumped one). A `PAID` booking is never bumped.
3. Else: `WAITING`.

**Refill.** A freed net (hold expired, or a `HELD` or `PAID` booking cancelled) goes at once to the waiting booking with the highest priority; among equals, the one booked first. It becomes `HELD` **at that moment**. A bumped or expired booking never comes back.

**Expiry.** A hold begun at time `s` expires at `s + h`: a command at `t ≥ s + h` already sees it expired. Before each command, handle all expiries up to `t`, **one at a time, earliest first** (equal times: the hold that began to be held first). A booking held from the waitlist at `s + h` can itself expire before the same command runs.
