A hostel gives gate passes for `1` to `30` days. Every pass gets a serial number: `101` for the first one, `102` for the next, and so on. **A refused request uses no number.** A student hands a pass back when they return.

**Write the class `GatePass`** with a private constructor and:

- `static GatePass issue(String name, int days)`: returns a new pass, or `null` if `days` is not in `1..30`;
- `int serial()`, `String name()`, `int days()`: these never change after the pass is made;
- `boolean handBack()`: marks this pass as returned and gives `true`. If it was returned already, it changes nothing and gives `false`;
- `static int out()`: the number of passes issued and not yet returned.

The program around the class is written for you. It runs `q` commands:

- `issue NAME D` prints the serial number of the new pass, or `refused`;
- `back S` prints `ok` or `already` for the pass with serial `S`, or `unknown` if no such pass was issued;
- `show S` prints `SERIAL NAME DAYS` using the pass's own methods, or `unknown`;
- `out` prints `GatePass.out()`.
