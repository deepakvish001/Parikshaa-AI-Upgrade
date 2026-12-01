Problem statements write big numbers in short forms. Learn to read them at a glance:

| Written | Means | Fits in int? |
|---|---|---|
| `10^5` | 100000 | yes |
| `10^9` | 1000000000 | yes |
| `2·10^9` | 2000000000 | yes, just (the limit is 2147483647) |
| `1e9` | 10^9, written the computer way | yes |
| `2^31 − 1` | 2147483647, the largest int | yes, exactly |
| `3·10^9` | 3000000000 | **no**: use long long / long |
| `10^18` | 1 followed by 18 zeros | **no**: use long long / long |

**The rule you will use all the time:** look at the largest value an answer can reach, not just the input. If `a` and `b` are each up to 10^5, then `a * b` can reach 10^10, which needs `long long` / `long`, even though each input fits in `int`.

In Java, a whole number written in code is an `int` unless you add `L`: `10000000000L`. Without the `L`, Java refuses to compile it, because it does not fit in an `int`. Example 4 shows a number that needs `long`.
