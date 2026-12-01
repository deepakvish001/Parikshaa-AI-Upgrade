The maths is the same in both languages. The traps are not.

| Need | C++ | Java |
|---|---|---|
| 2^k, 0 ≤ k ≤ 62 | `1LL << k` | `1L << k` |
| 64-bit integer | `long long` (up to about 9.2 · 10^18) | `long` (the same range) |
| Integer ⌊log₂ n⌋ for n ≥ 1 | `__lg(n)`, or `63 - __builtin_clzll(n)` for `long long` | `31 - Integer.numberOfLeadingZeros(n)` for `int`, `63 - Long.numberOfLeadingZeros(n)` for `long` |
| Real-valued log | `log2(x)`, `log(x)`, `log10(x)` return `double` | `Math.log(x)`, `Math.log10(x)`; log₂ is `Math.log(x) / Math.log(2)` |
| What int overflow does | Undefined behaviour: anything can happen | Wraps around silently (2147483647 + 1 = −2147483648) |

2 habits save you in both languages:

- **Prefer integer maths for logs and powers.** A `double` has only 53 bits of precision, so `log2(2^50 − 1)` comes out as exactly 50.0, and a digit count with `log10` breaks near 10^15 and above. Loops and bit tricks are exact.
- **Make the first operand 64-bit.** In `n * (n + 1) / 2` with `int n`, the product overflows before it is stored. Declare `long long n` (or `long n`), or write `1LL * n * (n + 1) / 2`.
