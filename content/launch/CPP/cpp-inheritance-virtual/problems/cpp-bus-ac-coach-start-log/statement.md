Write two child classes so that building a coach prints one line from every level of the chain, parent first.

`Vehicle` is written: `Vehicle(int seats)` prints `Vehicle <seats>`, and `seats()` gives the number back.

- `Bus`, a public child of `Vehicle`. `Bus(int seats, int route)` prints `Route <route>`.
- `AcBus`, a public child of `Bus`. `AcBus(int seats, int route, int temp)` prints `Cooling <temp>`. An AC bus always keeps `2` seats for the cooling unit, so its `Vehicle` part gets `seats - 2`.

Every level prints its line before the next one. The program then adds the coach's seats, read through a `const Vehicle&`, to a running total and prints it.
