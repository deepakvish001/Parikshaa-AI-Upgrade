When a result needs more bits than the type has, the extra bits are lost. In Java this is defined: the value **wraps around** like a car's odometer going from 99999 back to 00000. For example, in Java:

```text
int x = 50000, y = 50000;
x * y          →  -1794967296   (not 2500000000)
2147483647 + 1 →  -2147483648
```

In C++, overflow of a signed `int` is **undefined behaviour**: the language makes no promise at all. Usually you see the same wrapped value, but the compiler is allowed to do anything, and with optimisation it sometimes produces even stranger results. **Never write C++ code that relies on overflow.**

Signs that you have an overflow bug:

- A negative answer where only positive answers are possible.
- Samples pass, a large hidden test fails.
- The answer is right for small inputs and wrong for big ones.
