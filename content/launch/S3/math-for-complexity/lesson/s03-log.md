**log₂ n means: how many times can you halve n before you reach 1?** Halve 16: 8, 4, 2, 1. That is 4 halvings, so log₂ 16 = 4. And indeed 2^4 = 16: log₂ is the reverse of 2^k.

When n is not a power of two, round down: halve 20 (integer division) and you get 10, 5, 2, 1, which is 4 halvings, so ⌊log₂ 20⌋ = 4.

Why does this matter for speed? Because **anything that cuts the work in half each step finishes in about log₂ n steps.** Binary search on 10^6 sorted numbers takes about 20 steps. A loop `for (i = 1; i <= n; i *= 2)` runs ⌊log₂ n⌋ + 1 times.

Remember these:

| n | log₂ n (about) |
|---|---|
| 10^3 | 10 |
| 10^5 | 17 |
| 10^6 | 20 |
| 10^9 | 30 |
| 10^18 | 60 |

So **log₂ n is always small**: at most about 60 for any number that fits in 64 bits. That is why an extra "log n" factor is usually cheap.

In Big-O, the base of the log does not matter: log₂ n and log₁₀ n differ by a fixed factor (about 3.3). So we just write `log n`.
