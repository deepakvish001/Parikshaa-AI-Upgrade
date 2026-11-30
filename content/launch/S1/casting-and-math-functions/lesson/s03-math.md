The table above lists the math tools you will use most. In C++ they need `#include <cmath>` (and `<cstdlib>` or `<algorithm>` for `abs`, `min`, `max`); in Java they are all in `Math`, which is always there.

- `abs(-7)` is 7: the distance from zero.
- `min(4, 9)` is 4 and `max(4, 9)` is 9. They work for two values; S1's loops will extend them to many.
- `sqrt(49.0)` is 7.0, a **double**.
- `pow(a, b)` returns a **double** too. For whole-number powers this is a trap: `(int) pow(10, 2)` should be 100, but because doubles are not always exact, on some systems it can come out as 99.999… and the cast cuts it to 99. **For whole-number powers, multiply**: `y * y * y`, with `1LL *` when it can pass 2·10^9. Loops (later in S1) will do larger powers.

Example 3 uses `abs`, `min`, `max`, `sqrt` and an integer cube on the input `-7 3`.
