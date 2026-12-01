3 short statements, read line by line. Each program prints the sample output.

**Worked example 1: exactly 2 stalls (multi-test, sum of n).**

*Stall i sells item type a_i. Count the types sold by exactly 2 stalls. 1 ≤ t ≤ 10^4; each test: n (1 ≤ n ≤ 2·10^5), then a_1, ..., a_n (1 ≤ a_i ≤ n). The sum of n does not exceed 2·10^5.*

- "1 ≤ a_i ≤ n": values can index an array of size n + 1; no map needed.
- "exactly 2": a type sold 3 times does **not** count. For `1 2 2 3 3 3` the answer is 1; "at least 2" would give 2.
- "sum of n": O(n) per test; a global `cnt` must be cleared only in cells 0 to n.

The tests `1 2 2 3 3 3`, `4 4 1 1` and `1` give 1, 2 and 0.

**Worked example 2: nobody in their own seat (print any).**

*Print a permutation p of length n with p_i ≠ i for every i. If there are several answers, print any. If there is none, print -1. 1 ≤ t ≤ 10^4, sum of n ≤ 10^5.*

- "permutation": each of 1 to n exactly once.
- "print -1": for n = 1, p_1 must be 1, so the answer is -1. For n ≥ 2 an answer exists.
- "print any": shift left by 1: `2 3 ... n 1`. Every value moves.

If the sample shows `3 1 2` for n = 3, our `2 3 1` is still accepted by the checker.

**Worked example 3: good segments (tricky words).**

*Count the non-decreasing subarrays of length at least 2. 1 ≤ a_i ≤ 10^9, sum of n ≤ 2·10^5.*

- "subarray": contiguous, not a subsequence.
- "non-decreasing": equal neighbours count, so `5 5 5` is good.
- "at least 2": single elements do not count.
- The answer can reach about 2·10^10: use `long long` or `long`.

For `1 2 2 1 3` the good subarrays are `1 2`, `2 2`, `1 2 2` and `1 3`: 4. Strict "increasing" would give 2. For `5 5 5` the answer is 3. An element that extends a run to length L adds L - 1 subarrays.
