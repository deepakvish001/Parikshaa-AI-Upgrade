A sari showroom has `n` sales assistants and `n` customers for a festival day. There are `n·D` bookings. Booking `i` pairs assistant `a` with customer `c` for one trial. **Every assistant has exactly `D` bookings, and every customer has exactly `D` bookings.** The same pair may book more than once. `D` is a power of two.

The day is cut into `D` slots, numbered `1` to `D`.

**Give every booking a slot so that no assistant and no customer has two bookings in the same slot.** This is always possible. Any correct choice is accepted.

Write the function `assignSlots(n, d, a, c)` (in Python and C: `assign_slots`) that returns the slot of each booking, in the order given. In C it writes them into `slot`.
