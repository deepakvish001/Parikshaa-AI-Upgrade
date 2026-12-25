A hospital has `n` beds, all `FREE` at the start. A bed is in one of four states, and each state has a charge for one hour:

| state | charge per hour | allowed events |
|---|---|---|
| `FREE` | 0 | `b` (book) to `BOOKED`, `a` (arrive) to `OCCUPIED` |
| `BOOKED` | 30 | `a` to `OCCUPIED`, `x` (cancel) to `FREE` |
| `OCCUPIED` | 120 | `d` (discharge) to `CLEANING` |
| `CLEANING` | 10 | `c` (cleaned) to `FREE` |

An event that is not allowed in the bed's state changes nothing.

**Write the enum `BedState`** with those four constants, a method `int rate()` and a method `BedState next(char event)`. **Write the class `Ward`** too: `Ward(int n)`, `void event(int bed, char e)`, `void pass(int bed, int hours)` (the bed's bill grows by `hours` times the charge of its present state), `String show(int bed)` returning `STATE bill`, and `String summary()` returning two numbers: the total bill of all beds and the number of beds that are `OCCUPIED` now.

`main` is written for you.
