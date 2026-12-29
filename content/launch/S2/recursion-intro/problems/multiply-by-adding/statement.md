You get `t` days, each with `a`, the price of a thali in rupees, and `b`, the number of thalis sold. **Print `a × b`, the money for that day, computed using only addition.**

Write it as a recursive function `multiply(a, b)`:

- the base case is `b = 0`: no thali sold means `0` rupees;
- otherwise one more thali adds `a`, so `multiply(a, b) = a + multiply(a, b − 1)`.

Do not use the `*` operator for `a × b`. The answer can be as big as `5 · 10^12`, so use a 64-bit number (`long long` in C++ and C, `long` in Java).
