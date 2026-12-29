Write the class `GatePass` with a private constructor, for hostel passes of `1` to `30` days. Serials start at `101` and go `102`, and so on. **A refused request uses no number.**

- `static GatePass issue(String name, int days)`: a new pass, or `null` if `days` is not in `1..30`.
- `int serial()`, `String name()`, `int days()`: never change after making.
- `boolean handBack()`: mark this pass returned and give `true`; if already returned, change nothing and give `false`.
- `static int out()`: passes issued and not yet returned.

The program runs `q` commands:
- `issue NAME D` prints the new serial, or `refused`;
- `back S` prints `ok`, `already`, or `unknown` if no pass `S` was issued;
- `show S` prints `SERIAL NAME DAYS` using the pass's methods, or `unknown`;
- `out` prints `GatePass.out()`.
