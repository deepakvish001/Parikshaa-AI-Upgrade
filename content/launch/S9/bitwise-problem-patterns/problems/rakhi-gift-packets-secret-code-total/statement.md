**Find how many codes `x` with `0 ≤ x < 2^30` make the sum of `a[i] ^ x` equal to `S`, and the smallest such code.**

There are `n` packets, packet `i` had the number `a[i]`, and `^` is bitwise XOR. `x` is the same for every packet.

Write the function `secretCodes(n, S, a)` (in Python and C: `secret_codes`) that returns the count and the smallest code. If no code fits, the count is `0` and the code is `-1`.
