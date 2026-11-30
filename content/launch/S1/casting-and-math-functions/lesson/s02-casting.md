**Casting** means turning a value of one type into another.

**Implicit** (automatic) casting happens when two types meet in one operation: the smaller type is widened to the bigger one. `int + long long` is done in `long long`; `int / double` is done in `double`. So `7 / 2` is 3 but `7 / 2.0` is 3.5: the `2.0` is a double, so the 7 is widened first.

**Explicit** casting is when you ask for it: `(double) total` (C++ and Java), or `double(total)` in C++. **The cast must come before the operation it should change.**

- `(double) total / people` → `total` becomes a double, then the division is a double division: 10 / 4 = 2.5.
- `(double) (total / people)` → the int division happens first, giving 2, and only then becomes 2.0. Too late.

Going the other way, from `double` to `int`, **cuts off** the decimal part: `(int) 7.9` is 7, not 8.

**Printing decimals the same way in both languages.** C++ prints `7.0` as `7` and Java prints it as `7.0`. To get the same text, always print a fixed number of decimals: C++ `cout << fixed << setprecision(2) << x;` (with `#include <iomanip>`), Java `System.out.printf("%.2f%n", x);`. Examples 1 and 2 do this.
