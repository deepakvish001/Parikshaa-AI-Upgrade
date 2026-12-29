Teen integers `a`, `b` aur `c` ke liye **bilkul wahi nikaalo jo in bina brackets wale macros wala program print karta hai**, wo nahi jo likhne wala chahta tha.

```c
#define ADD(x, y)  x + y
#define SQUARE(x)  x * x
#define HALF(x)    x / 2
#define BIG(x, y)  x > y ? x : y
```

Wo ye paanch values print karta hai:

```c
100 - ADD(a, b)
SQUARE(a + b)
HALF(a + b)
ADD(a, b) * c
10 + BIG(a, b)
```

Division point ke baad wala hissa hata deta hai, isliye `-7 / 2` `-3` hai.

Tumhe `printed(a, b, c, out)` likhna hai, jo paanch values `out[0]` se `out[4]` mein rakhe. Program input padhta hai aur `out` print karta hai.
