**Task: the fastest-growing class that fits.** Read 1 integer n (1 ≤ n ≤ 10^18). Go through this list in order and print the **first** class whose operation count for this n is at most 10^8.

| Print | Operation count |
|---|---|
| `n!` | 1 · 2 · … · n |
| `2^n` | 2 to the power n |
| `n^3` | n · n · n |
| `n^2` | n · n |
| `n log n` | n · L(n), where L(n) is the smallest k ≥ 0 with 2^k ≥ n |
| `n` | n |
| `log n` | L(n), which always fits |

For n = 10, 10! = 3628800 ≤ 10^8, so print `n!`. For n = 200000, n! and 2^n are huge, n³ = 8 · 10^15 and n² = 4 · 10^10 are too big, and n · L(n) = 200000 · 18 = 3600000 fits, so print `n log n`.

The trap is overflow. For n = 10^18, n · n is 10^36, far past the 64-bit limit of about 9.2 · 10^18. The product silently becomes garbage, and in C++ signed overflow is even undefined behaviour. So check that n is small enough **before** you multiply: n³ cannot fit when n > 1000, and n² cannot fit when n > 10^5. Stop the n! product as soon as it passes 10^8. Read n as `long long` in C++ and `long` in Java.
