Write the enum `BedState` and the class `Ward` for `n` hospital beds, all `FREE` at the start.

| state | charge per hour | allowed events |
|---|---|---|
| `FREE` | 0 | `b` (book) to `BOOKED`, `a` (arrive) to `OCCUPIED` |
| `BOOKED` | 30 | `a` to `OCCUPIED`, `x` (cancel) to `FREE` |
| `OCCUPIED` | 120 | `d` (discharge) to `CLEANING` |
| `CLEANING` | 10 | `c` (cleaned) to `FREE` |

An event not allowed in the bed's state changes nothing.

`BedState` has those four constants, `int rate()` and `BedState next(char event)`. `Ward` has `Ward(int n)`, `void event(int bed, char e)`, `void pass(int bed, int hours)` (the bed's bill grows by `hours` times its present state's charge), `String show(int bed)` returning `STATE bill`, and `String summary()` returning the total bill of all beds and the number of beds `OCCUPIED` now.

`main` is written.
