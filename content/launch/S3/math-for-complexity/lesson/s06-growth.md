Now put it all together. For each common running time, here is the number of steps at a few sizes, and what happens against the budget of about 10^8 steps per second.

| f(n) | n = 10 | n = 10^3 | n = 10^5 | n = 10^6 | Largest n for about 10^8 steps |
|---|---|---|---|---|---|
| log n | 3 | 10 | 17 | 20 | any n |
| n | 10 | 10^3 | 10^5 | 10^6 | about 10^8 |
| n log n | 33 | 10^4 | 1.7 · 10^6 | 2 · 10^7 | about 5 · 10^6 |
| n² | 100 | 10^6 | 10^10 | 10^12 | about 10^4 |
| n³ | 1000 | 10^9 | 10^15 | 10^18 | about 500 |
| 2^n | 1024 | huge | huge | huge | about 26 |
| n! | 3628800 | huge | huge | huge | about 11 |

Read the table from the right column: **the constraint on n tells you which running time the problem wants.** n ≤ 20 suggests 2^n (try every subset). n ≤ 500 allows n³. n ≤ 10^5 needs n log n or better. The next chapter turns this into a full rule.

**Worked example 4 (C++ and Java).** For n = 10^5 the program below computes each cost in 64 bits and compares it with 10^8. It uses L, the number of binary digits of n (17 here), for log n. Notice that 2^n and n! are not even computed: they are far beyond 64 bits.
