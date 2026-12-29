Count the total bits that change while a binary counter goes from `a` to `b` in steps of 1.

The counter shows the number in **binary**, with as many bits as needed: the rightmost is worth 1, the next one 2, then 4, 8, and so on. In one **step**, from `x` to `x + 1`, each bit that turns on or off is **1 flip**. From 3 (`011`) to 4 (`100`) is 3 flips; from 4 to 5 is 1 flip.

**For each pair, print the total number of flips made while the counter went from `a` to `b`.** If `a = b`, the answer is `0`.

Write a function `flipsFromZero(n)` (in Python and C: `flips_from_zero`) that returns the flips made from 0 up to `n`, and use it for the answer.

`b` can be `10^18`, so there can be about `10^18` steps: too slow one by one. Use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
