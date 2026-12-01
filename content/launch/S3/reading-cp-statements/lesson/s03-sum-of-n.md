Most statements put many tests in 1 file:

*The 1st line contains t (1 ≤ t ≤ 10^4). Each test starts with n (1 ≤ n ≤ 2·10^5) ... It is guaranteed that the sum of n over all test cases does not exceed 2·10^5.*

The last sentence is the key. All tests **together** hold at most 2·10^5 elements: 1 test with n = 2·10^5, or 10^4 tests with n = 20, but never 10^4 big tests. So add the cost over all tests:

| Work per test | Worst total | Verdict |
|---|---|---|
| O(n) | 2·10^5 | Fine |
| O(n log n) | about 3.5·10^6 | Fine |
| O(n²) | 4·10^10 (1 test with n = 2·10^5) | TLE |
| O(MAX): touch all 2·10^5 cells of a global array | 10^4 × 2·10^5 = 2·10^9 | TLE |

The last row is the trap: clearing a full array in each test costs t times, even when every test is tiny.

> **Note:** With **no** "sum of n" line, the worst case is t × max n. Then each test must be very cheap.
