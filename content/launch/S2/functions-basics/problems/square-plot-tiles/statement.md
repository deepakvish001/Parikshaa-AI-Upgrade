In the farming game **Khet Kingdom**, Harsh owns many pairs of square plots. In the game a plot can be very big: a side can be up to `10^9` metres.

Harsh wants to cover both plots of a pair fully with tiles. Every tile is a `1` by `1` metre square. A square plot with side `a` needs `a × a` tiles.

You get `t` pairs of plots. **For each pair, print the total number of tiles needed for both plots.**

Write a function `square(x)` that returns `x × x`, and use it once for each plot. The answer can be as big as `2·10^18`, which does not fit in a 32-bit `int`. So `square` must return a **64-bit** value: `long long` in C++ and C, `long` in Java, `BigInt` in JavaScript.

Both sides are at least `1`, so the answer is never zero.
