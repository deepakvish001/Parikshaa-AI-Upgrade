**Compute exactly what a program with these unbracketed macros prints** for three integers `a`, `b` and `c`, not what its author wanted.

```c
#define ADD(x, y)  x + y
#define SQUARE(x)  x * x
#define HALF(x)    x / 2
#define BIG(x, y)  x > y ? x : y
```

It prints these five values:

```c
100 - ADD(a, b)
SQUARE(a + b)
HALF(a + b)
ADD(a, b) * c
10 + BIG(a, b)
```

Division drops the part after the point, so `-7 / 2` is `-3`.

You write `printed(a, b, c, out)`, which puts the five values into `out[0]` to `out[4]`. The program reads the input and prints `out`.
