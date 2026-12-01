2 short problems, done as in a live round: read, check the limits, pick the approach, fill the template, catch the bug that would cost a penalty.

**Worked example 1: neighbour pairs (a problem A).**

*A shop sold a_i tickets on day i. Print the largest total of 2 neighbouring days. 1 ≤ t ≤ 10^4; each test has n (2 ≤ n ≤ 2·10^5), then a_1, ..., a_n (1 ≤ a_i ≤ 10^9). The sum of n is at most 2·10^5.*

- **Read:** neighbouring, so `a[i] + a[i + 1]`, not any 2 days.
- **Limits:** 1 pass per test is fine. n ≥ 2, so a pair exists.
- **Approach:** 1 loop keeping the best pair sum. Starting at 0 is safe, since every a_i ≥ 1.
- **The penalty bug:** 10^9 + 10^9 = 2·10^9, above the `int` limit 2147483647. The samples may not show it; the values check does.

For `3 9 2 7`, `1000000000 1000000000` and `1 1 1 1 1` it prints 12, 2000000000 and 2.

**Worked example 2: record days (a problem B).**

*A sensor gives readings b_1, ..., b_n. Day i is a record if b_i is greater than every earlier reading of the same test; day 1 is always a record. Count the records. 1 ≤ t ≤ 10^4, 1 ≤ n ≤ 2·10^5, −10^9 ≤ b_i ≤ 10^9, sum of n at most 2·10^5.*

- **Read:** "greater", not "at least": an equal reading is no record.
- **Limits:** readings can be negative.
- **Approach:** 1 pass; keep the best so far; count each reading that beats it.
- **The penalty bug:** `best = 0` at the start. For `-5 -8 -3 -4` it counts 0 instead of 2. Start below every input: `LLONG_MIN` or `Long.MIN_VALUE`. As a local of `solve()`, `best` is fresh in every test.

For `3 1 4 4 6`, `-5 -8 -3 -4` and `0` it prints 3, 2 and 1.
