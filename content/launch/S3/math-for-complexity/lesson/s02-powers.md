Start with one fact: **2^10 = 1024, which is about 10^3**. Every other power of two follows from it.

| k | 2^k (exact) | about |
|---|---|---|
| 10 | 1024 | 10^3 (a thousand) |
| 20 | 1048576 | 10^6 (a million) |
| 30 | 1073741824 | 10^9 (a billion) |
| 31 | 2147483648 | just past `int` |
| 40 | 1099511627776 | 10^12 |
| 60 | 1152921504606846976 | 10^18 |
| 62 | 4611686018427387904 | 4.6 · 10^18 |

2 rules come out of this table:

- **Every 10 steps of k, multiply by about 1000.** So 2^50 ≈ 10^15 without any calculator.
- **To turn 10^k into a power of two, multiply k by about 3.3.** 10^9 ≈ 2^30, 10^18 ≈ 2^60.

Now the limits of the types you use every day:

- A 32-bit `int` holds up to **2^31 − 1 = 2147483647**, about **2 · 10^9**.
- A 64-bit `long long` (C++) or `long` (Java) holds up to **2^63 − 1 = 9223372036854775807**, about **9.2 · 10^18**.

So any value above about 2 · 10^9 needs 64 bits, and any value above about 9 · 10^18 does not fit even there.

> **Note:** In code, 2^k is a shift: `1LL << k` in C++ and `1L << k` in Java, for 0 ≤ k ≤ 62. Plain `1 << k` is a 32-bit shift and is wrong from k = 31.
