**Example 1: even or odd** (in the if-else section). `n % 2 == 0` is true for even numbers. The C++ tab runs it on 14 (`Even`), the Java tab on 7 (`Odd`). Try 0 yourself: 0 % 2 is 0, so 0 is even.

**Example 2: the bigger of two numbers** (in the if-else section). Start with `bigger = a`, then `if (b > a) bigger = b;`. For `18 25` it prints 25. When the two are equal, the `if` is false and `bigger` stays `a`, which is still correct.

**Example 3: pass or fail at the boundary** (in the if-else section). The rule is "33 or more passes", so the condition is `marks >= 33`. The input is exactly 33, the most important test.

**Example 4: comparing words** (in the dry run section above). A shop's door opens only for the password `chai`. Note `==` in C++ and `equals` in Java.

**Example 5: a half ticket** (in the dry run below). Children under 12 pay half. The default shape again: `pay = price`, then change it only for children.
