Write three child classes of `Ticket`, each with its own `name()` and `fare(int km)`.

`Ticket` is written, the full ticket: `fare(km)` is `11 + 2 * km`, `name()` is `full`, and `roundTrip(km)` is two fares minus 5, never below 0. `roundTrip` calls `fare` and cannot be overridden.

- `HalfTicket`: name `half`, half of the full fare, rounded **up**.
- `SeniorTicket`: name `senior`, 70% of the full fare: full fare times 7, divided by 10, rounded down.
- `PassTicket`: name `pass`, free up to 10 km; after that 2 for every km beyond 10.

The program holds every ticket in a `Ticket` variable and prints name, fare and round trip.
