- **Binary**: bit i is worth 2^i, and **bits are numbered from 0**, the lowest on the right. Read bit i with `(x >> i) & 1`.
- **Two's complement**: the top bit is worth −2^(w − 1). −x = `~x + 1`, `~x` = −x − 1, −1 is all 1s, and the smallest value is its own negative.
- **6 operators**: `&` keeps, `|` turns on, `^` flips, `~` flips all, `<<` multiplies by 2^k, `>>` divides by 2^k rounding down. **Brackets always**: `&`, `|`, `^` bind weaker than `==`.
- **1 bit**: check `(x >> i) & 1`, set `x | (1 << i)`, clear `x & ~(1 << i)`, toggle `x ^ (1 << i)`. Set and clear are safe to repeat.
- **XOR**: `a ^ 0` = a, `a ^ a` = 0, order does not matter, so pairs cancel. It is addition without the carry. It cannot count to 3.
- **2 tricks**: `x & (x - 1)` clears the lowest set bit (power of two: x > 0 and the result is 0; the count loop runs popcount times). `x & -x` is the lowest set bit as a value.
- **Library**: C++ `__builtin_popcountll`, `__builtin_ctzll`, `63 - __builtin_clzll(x)` (never on 0); Java `Long.bitCount`, `Long.numberOfTrailingZeros`, `63 - Long.numberOfLeadingZeros(x)`. Not `log2`.
- **Shift traps**: `1 << 31` and `1 << 40` are wrong; write `1LL << 40` in C++ and `1L << 40` in Java. `>>` copies the sign; Java `>>>` and C++ unsigned bring in 0s. A count must be 0 to width − 1. `byte` and `short` turn into `int` with their sign: mask with `0xFF` or `0xFFFF`.
- **Check new bit code** against a slow, obvious version, as worked examples 1, 2 and 4 do.

The revision card below holds the same facts in 1 place. Then try the hands-on task: a row of exam seats, checked with 1 shift, 1 AND and a trailing-zero count.
