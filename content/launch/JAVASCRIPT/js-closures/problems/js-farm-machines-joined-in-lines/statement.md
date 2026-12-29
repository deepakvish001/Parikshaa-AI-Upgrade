**Write the functions `pipe(...fns)` and `compose(...fns)`.** Both take any number of functions of one number, also zero, and return **one new function** of one number:

- `pipe(f, g, h)(x)` runs `f` first: it is `h(g(f(x)))`.
- `compose(f, g, h)(x)` runs `h` first: it is `f(g(h(x)))`.
- With no functions at all, the new function returns `x` unchanged.

A line is built once and then **used for several numbers**. It must give the same result every time.

The program makes the machines and lines and calls your functions.
