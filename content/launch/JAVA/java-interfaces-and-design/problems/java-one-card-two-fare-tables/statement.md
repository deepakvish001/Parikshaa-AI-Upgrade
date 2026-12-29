Write `SmartCard implements Metro, Bus`, one card for both. Both interfaces have `default` methods `long fare(int km)` and `String line()`.

- `String line()`: the two line names joined, metro first: `METRO+BUS`.
- `long fare(int km)`: the smaller of the two fares. Asking for a fare charges nothing.
- `String cheaper(int km)`: the line name of the company with the smaller fare; on a tie, the metro's.
- `void ride(int km)`: charge one ride of `km` km at `fare(km)`.
- `long total()`: money charged by all rides so far.

Take the fares and names from the interfaces' own methods. The program prints `card.line()` first.
