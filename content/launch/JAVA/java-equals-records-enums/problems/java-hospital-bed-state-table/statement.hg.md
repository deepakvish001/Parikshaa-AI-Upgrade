Ek hospital mein `n` beds hain, shuru mein sab `FREE`. Bed chaar mein se ek state mein hota hai, aur har state ka ek ghante ka charge hai:

| state | charge per hour | allowed events |
|---|---|---|
| `FREE` | 0 | `b` (book) se `BOOKED`, `a` (arrive) se `OCCUPIED` |
| `BOOKED` | 30 | `a` se `OCCUPIED`, `x` (cancel) se `FREE` |
| `OCCUPIED` | 120 | `d` (discharge) se `CLEANING` |
| `CLEANING` | 10 | `c` (cleaned) se `FREE` |

Jo event bed ki state mein allowed nahi hai wo kuch nahi badalta.

**Enum `BedState` likho** in chaar constants, method `int rate()` aur method `BedState next(char event)` ke saath. **Class `Ward` bhi likho**: `Ward(int n)`, `void event(int bed, char e)`, `void pass(int bed, int hours)` (bed ka bill `hours` guna abhi wali state ke charge se badhta hai), `String show(int bed)` jo `STATE bill` return kare, aur `String summary()` jo do numbers return kare: sab beds ka total bill aur abhi `OCCUPIED` beds ki ginti.

`main` likha hua hai.
