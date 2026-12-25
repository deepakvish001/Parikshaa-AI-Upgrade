A depot writes a start log whenever a coach is made ready. The class `Vehicle` is written for you: `Vehicle(int seats)` prints `Vehicle <seats>`, and `seats()` gives the number back.

**Write two classes.**
- `Bus`, a public child of `Vehicle`. `Bus(int seats, int route)` prints `Route <route>`.
- `AcBus`, a public child of `Bus`. `AcBus(int seats, int route, int temp)` prints `Cooling <temp>`. An AC bus always keeps `2` seats for the cooling unit, so its `Vehicle` part gets `seats - 2`.

Every level of the chain must have printed its own line before the next one prints. After building a coach the program adds its seats, read through a `const Vehicle&`, to a running total and prints the total.
