You get `t` halls, each a rectangle of `a` by `b` centimetres. Cover each floor with **square tiles, all of the same size**:

- every tile is a whole number of centimetres on each side;
- the tiles must cover the floor **exactly**, with no gap and no tile cut;
- the tiles should be **as big as possible**.

A square tile of side `s` covers the floor exactly when `s` divides both `a` and `b`. So the best side is the **greatest common divisor** of `a` and `b`.

You get `t` halls. For each hall, **print the side of the biggest tile and the number of tiles needed**, separated by a space.

Write a function `gcdOf(a, b)` that uses Euclid's rule. The number of tiles can be close to 10^18, so keep it in a 64-bit integer.
