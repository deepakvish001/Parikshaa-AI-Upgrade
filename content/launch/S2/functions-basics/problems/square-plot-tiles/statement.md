A square plot with side `a` metres needs `a × a` tiles of size `1` by `1` metre. A side can be up to `10^9`. You get `t` pairs of square plots. **For each pair, print the total number of tiles needed for both plots.**

Write a function `square(x)` that returns `x × x`, and use it once for each plot. The answer can be as big as `2·10^18`, which does not fit in a 32-bit `int`. So `square` must return a **64-bit** value: `long long` in C++ and C, `long` in Java, `BigInt` in JavaScript.

Both sides are at least `1`, so the answer is never zero.
