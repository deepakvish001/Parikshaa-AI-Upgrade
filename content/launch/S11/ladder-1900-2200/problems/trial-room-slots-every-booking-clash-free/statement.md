There are `n` sales assistants, `n` customers and `n·D` bookings; booking `i` pairs assistant `a` with customer `c`. **Give every booking a slot from `1` to `D` so that no assistant and no customer has two bookings in the same slot.**

- **Every assistant has exactly `D` bookings, and every customer has exactly `D` bookings.**
- The same pair may book more than once.
- `D` is a power of two.
- A correct assignment always exists. Any correct choice is accepted.

Write the function `assignSlots(n, d, a, c)` (in Python and C: `assign_slots`) that returns the slot of each booking, in the order given. In C it writes them into `slot`.
