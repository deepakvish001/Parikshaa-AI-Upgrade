A job of size `n ≥ 1` costs `n^c` units, then splits into `a` jobs of size `floor(n / b)`, which do the same. A job of size `0` costs nothing and does not split.

For `a = 2`, `b = 2`, `c = 1`, `n = 5`: size 5 costs 5 and makes two jobs of size 2; each costs 2 and makes two of size 1; each of those costs 1. Total `5 + 2 · 2 + 4 · 1 = 13`.

**For each of `t` questions `a b c n`, print the total work of the whole tree, modulo `1000000007`.**

Write a recursive function `treeCost(a, b, c, n)` (in Python and C: `tree_cost`). With `a = 8`, `b = 10`, `n = 10^18` the bottom level alone has `8^18` jobs, so you cannot visit every job. But all children of a job have the **same** size, and so the same cost.

Keep `n` in a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript). Take the modulo before multiplying big numbers: `n · n` with `n = 10^18` does not fit in 64 bits.
