A post office writes a secret code `x` on each parcel, a whole number from `0` to `p - 1`, where `p` is a **prime**. Two machines stamp the parcel. The first stamps `x^k mod p` and the second stamps `x^m mod p`. (`mod` is the remainder after division.) A clerk reads the two stamps `a` and `b`.

**Find every code `x` with `x^k mod p = a` and `x^m mod p = b`.**

It is promised that the greatest common divisor of `k`, `m` and `p - 1` is at most `50000`.

Write the function `secretCodes(p, k, m, a, b)` (in Python and C: `secret_codes`) that returns the codes in increasing order.
