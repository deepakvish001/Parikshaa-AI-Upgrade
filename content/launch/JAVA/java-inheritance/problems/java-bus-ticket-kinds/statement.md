A town bus sells tickets. The class `Ticket` is already written. It is the full ticket: `fare(km)` is `11 + 2 * km`, its `name()` is `full`, and `roundTrip(km)` is two fares minus 5, never below 0. `roundTrip` calls `fare`, and it cannot be overridden.

**Write three child classes of `Ticket`, each with its own `name()` and `fare(int km)`.**

- `HalfTicket`: name `half`, half of the full fare, rounded **up**.
- `SeniorTicket`: name `senior`, 70% of the full fare: full fare times 7, divided by 10, rounded down.
- `PassTicket`: name `pass`, free up to 10 km; after that 2 for every km beyond 10.

The program around the classes holds every passenger's ticket in a `Ticket` variable and prints its name, fare and round trip.
