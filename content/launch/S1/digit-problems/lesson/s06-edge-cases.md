**Overflow when reversing.** An `int` holds up to 2147483647. 1000000009 fits, but its reverse 9000000001 does not. In C++ the overflow gives garbage; in Java the value silently wraps to a wrong number. Keep `rev` in a `long long` (C++) or `long` (Java): the reverse of any `int` has at most 10 digits, which 64 bits always hold.

**n = 0.** The condition `n > 0` is false at once, so the loop runs zero times:

| Task | The loop alone gives | Right answer |
|---|---|---|
| digit count | 0 | 1 |
| digit sum or reverse | 0 | 0 |
| base change | nothing | `0` |

So the count needs one line before the loop: `if (n == 0) count = 1;`. Example 4 is safe, because `p` starts at 1 and it prints one `0`.

**Negative numbers.** `-472 % 10` is -2 in C++ and Java. Most digit problems promise n ≥ 0; if not, remember the sign and work on the positive value.
