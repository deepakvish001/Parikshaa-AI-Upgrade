`n` hospital beds ke liye enum `BedState` aur class `Ward` likho; shuru mein sab `FREE`.

| state | charge per hour | allowed events |
|---|---|---|
| `FREE` | 0 | `b` (book) se `BOOKED`, `a` (arrive) se `OCCUPIED` |
| `BOOKED` | 30 | `a` se `OCCUPIED`, `x` (cancel) se `FREE` |
| `OCCUPIED` | 120 | `d` (discharge) se `CLEANING` |
| `CLEANING` | 10 | `c` (saaf) se `FREE` |

Bed ki state mein jo event allowed nahi wo kuch nahi badalta.

`BedState` mein chaar constants, `int rate()` aur `BedState next(char event)`. `Ward` mein `Ward(int n)`, `void event(int bed, char e)`, `void pass(int bed, int hours)` (bed ka bill abhi ki state ke charge ka `hours` guna badhta hai), `String show(int bed)` jo `STATE bill` de, aur `String summary()` jo saare beds ka total bill aur abhi `OCCUPIED` beds ki ginti de.

`main` likha hua hai.
