In both C++ and Java, `a % m` keeps the **sign of `a`**. So `-15 % 7` is -1, not 6. The 2 languages agree here, but maths says the remainder of -15 by 7 is 6, because -15 = 7 · (-3) + 6. Negative results break array indexes, hash buckets and answers that must be "modulo 10^9 + 7".

The fix: `((a % m) + m) % m`. The 1st `%` brings `a` into the range from -(m - 1) to m - 1. Adding `m` makes it 1 to 2m - 1. The last `%` brings it into 0 to m - 1. For positive `a` it changes nothing.

Java also has `Math.floorMod(a, m)`, which gives the same result for a positive `m`. It works for `int` and `long`.

> **Note:** Use `long long` or `long` when `a` can be big. And mind the middle step: `(a % m) + m` is below 2m, so for `m` up to about 4.6 · 10^18 it fits in 64 bits.
