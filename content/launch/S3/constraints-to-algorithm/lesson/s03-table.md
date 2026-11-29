Do the division in reverse and you get the most useful table in competitive programming. Read n from the constraints, find its row, and you know the slowest complexity that still passes in about 1 second.

| If n is up to | Aim for | Typical idea |
|---|---|---|
| 10 to 11 | O(n!) | try every order |
| 20 to 25 | O(2^n) or O(2^n · n) | try every subset, bitmask DP |
| 500 | O(n³) | 3 nested loops |
| 5000 | O(n²) | check every pair, a 2D DP table |
| 10^5 to 10^6 | O(n log n) | sorting, binary search, a tree structure |
| 10^7 to 10^8 | O(n) | 1 pass, prefix sums, 2 pointers |
| 10^18 | O(log n) or O(1) | a formula, halving, fast power |

**Worked example 2** finds the exact edges: the largest n for which each class stays within 10^8. They are 11 for n!, 26 for 2^n, 22 for 2^n · n, 464 for n³, 10000 for n², about 4.3 · 10^6 for n log n, and 10^8 for n. The table is lower on purpose, to leave room for constant factors.

**The limit is also a hint.** If n ≤ 2 · 10^5, the setter wants to stop O(n²) and allow O(n log n). If n ≤ 18, an exponential solution is expected.

**The sum of n over test cases.** If a problem has t test cases and says "the sum of n does not exceed 2 · 10^5", count your work over that sum, not per test. An O(n log n) solution costs about 2 · 10^5 · 18 in total, whatever t is. But watch costs that do not depend on n. If you clear a full array of size 2 · 10^5 in every test and t = 10^4, that alone is 2 · 10^9 steps. Worked example 4 shows this.

**Read the memory limit too.** A common limit is 256 MB. An `int` takes 4 bytes and a `long long` takes 8.

| Data | Memory |
|---|---|
| 10^6 `int` | 4 MB |
| 10^7 `int` | 40 MB |
| 10^7 `long long` | 80 MB |
| 5000 × 5000 `int` | 100 MB |
| 10^4 × 10^4 `int` | 400 MB, too much |

So n = 10^4 allows O(n²) time, which is 10^8 steps, but not an n × n table. Then keep only O(n) memory, for example only the last row of a DP.
