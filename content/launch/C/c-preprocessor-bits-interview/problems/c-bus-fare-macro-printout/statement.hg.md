Bus conductor ki ticket machine mein ek C program chalta hai jiske macros mein brackets nahi hain:

```c
#define ADD(x, y)  x + y
#define SQUARE(x)  x * x
#define HALF(x)    x / 2
#define BIG(x, y)  x > y ? x : y
```

Teen integers `a`, `b` aur `c` ke liye wo ye paanch values print karta hai:

```c
100 - ADD(a, b)
SQUARE(a + b)
HALF(a + b)
ADD(a, b) * c
10 + BIG(a, b)
```

**Wahi print karo jo machine sach mein print karti hai**, wo nahi jo likhne wala chahta tha. Division point ke baad wala hissa hata deta hai, isliye `-7 / 2` `-3` hai.

Tumhe `printed(a, b, c, out)` likhna hai, jo paanch values `out[0]` se `out[4]` mein rakhe. Program input padhta hai aur `out` print karta hai.
