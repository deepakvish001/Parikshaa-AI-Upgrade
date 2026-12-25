A sailor has to tell `n` lighthouses apart. The harbour office gives every lighthouse its own **code**: the set of nights, out of nights `1` to `m`, on which its lamp burns.

- Every lighthouse burns on **at least one** night.
- No two lighthouses have **the same** set of nights.
- There is little oil: on any one night **at most `k`** lighthouses burn.

**Make `m`, the number of nights, as small as possible, and give a code to every lighthouse.** Any correct codes with the smallest `m` are accepted.

Write the function `nightSignals(n, k)` (in Python and C: `night_signals`). In Python, C++ and JavaScript it returns `m` and then the codes, a list of `n` lists of nights. In Java it adds the codes to the list `codes` and returns `m`. In C it returns `m` and writes the number of nights of each code into `size` and the nights, code after code, into `nights`.
