The college mess sells a thali for `a` rupees. At the end of each day the manager knows `b`, the number of thalis sold. He wants the day's money, `a × b`. But the old cash calculator has a broken `×` key: **only `+` works**.

You get `t` days. For each day you get `a` and `b`. **Print `a × b`, the money for that day, computed using only addition.**

Write it as a recursive function `multiply(a, b)`:

- the base case is `b = 0`: no thali sold means `0` rupees;
- otherwise one more thali adds `a`, so `multiply(a, b) = a + multiply(a, b − 1)`.

Do not use the `*` operator for `a × b`. The answer can be as big as `5 · 10^12`, so use a 64-bit number (`long long` in C++ and C, `long` in Java).
