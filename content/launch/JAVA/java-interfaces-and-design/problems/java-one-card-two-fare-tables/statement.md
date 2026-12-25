A town sells one card for both the metro and the bus. The two companies already have their fare tables, written as `default` methods in the interfaces `Metro` and `Bus`: `long fare(int km)` and `String line()`.

**Write the class `SmartCard implements Metro, Bus`.** It needs:

- `String line()`: the two line names joined, the metro first: `METRO+BUS`.
- `long fare(int km)`: the smaller of the two companies' fares. Asking for a fare charges nothing.
- `String cheaper(int km)`: the line name of the company with the smaller fare; on a tie, the metro's.
- `void ride(int km)`: charge one ride of `km` km at `fare(km)`.
- `long total()`: the money charged by all rides so far.

Take the fares and names from the interfaces' own methods. The program around the class reads the input and prints; it first prints `card.line()`.
