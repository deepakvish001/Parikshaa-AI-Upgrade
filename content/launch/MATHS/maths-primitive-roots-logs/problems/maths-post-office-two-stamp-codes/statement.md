**Find every whole number `x` from `0` to `p - 1` with `x^k mod p = a` and `x^m mod p = b`**, where `p` is a **prime**.

- `mod` is the remainder after division.
- It is promised that the greatest common divisor of `k`, `m` and `p - 1` is at most `50000`.

Write the function `secretCodes(p, k, m, a, b)` (in Python and C: `secret_codes`) that returns the codes in increasing order.
