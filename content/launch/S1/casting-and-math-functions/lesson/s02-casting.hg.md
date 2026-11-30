**Casting** matlab ek type ki value ko doosre type me badalna.

**Implicit** (apne aap) casting tab hoti hai jab ek operation me do types milte hain: chhota type bade me badal jaata hai. `int + long long` `long long` me hota hai; `int / double` `double` me. Isliye `7 / 2` 3 hai par `7 / 2.0` 3.5: `2.0` double hai, isliye 7 pehle bada kiya jaata hai.

**Explicit** casting jab aap khud maango: `(double) total` (C++ aur Java), ya C++ me `double(total)`. **Cast us operation se pehle aana chahiye jise badalna hai.**

- `(double) total / people` → `total` double banta hai, phir division double division hai: 10 / 4 = 2.5.
- `(double) (total / people)` → int division pehle hota hai, 2 deta hai, aur tab 2.0 banta hai. Bahut der ho gayi.

Ulti disha me, `double` se `int`, dashamlav hissa **kaat deta hai**: `(int) 7.9` 7 hai, 8 nahi.

**Dono bhashaon me dashamlav ek jaisa chhapna.** C++ `7.0` ko `7` chhaapta hai aur Java `7.0`. Ek jaisa text paane ke liye hamesha fixed decimals chhapo: C++ `cout << fixed << setprecision(2) << x;` (`#include <iomanip>` ke saath), Java `System.out.printf("%.2f%n", x);`. Udaharan 1 aur 2 yahi karte hain.
