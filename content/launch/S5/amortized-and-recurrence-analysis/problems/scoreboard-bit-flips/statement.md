For the science exhibition at Kendriya Vidyalaya, Arjun built a visitor counter out of bulbs. The bulbs stand in a row and show the count in **binary**: the rightmost bulb is worth 1, the next one 2, then 4, 8, and so on. A bulb that is on means 1, a bulb that is off means 0. There are as many bulbs as needed.

Every time a visitor walks in, the count goes up by **one step**, from `x` to `x + 1`. Some bulbs change: each bulb that turns on or turns off is **1 flip**. For example, from 3 (`011`) to 4 (`100`) three bulbs change, so that step is 3 flips. From 4 to 5 only one bulb turns on: 1 flip.

The counter once showed `a`, and later it showed `b`, with only single steps in between. **For each pair, print the total number of flips made while the counter went from `a` to `b`.** If `a = b`, no step was made and the answer is `0`.

Write a function `flipsFromZero(n)` (in Python and C: `flips_from_zero`) that returns the flips made from 0 up to `n`, and use it for the answer.

The counts are huge: `b` can be `10^18`, so there can be about `10^18` steps. Doing them one by one is far too slow, and the answer needs a 64-bit integer (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
