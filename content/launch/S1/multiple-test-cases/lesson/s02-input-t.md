A statement usually says it like this:

```text
The first line contains t (1 <= t <= 10^4), the number of test cases.
Each test case is one line with two integers a and b.
For each test case, print a + b on its own line.
```

So the input for 3 cases looks like this, and the output has exactly 3 lines:

| input line | meaning | output line |
|---|---|---|
| `3` | t: three cases follow | – |
| `2 5` | case 1 | `7` |
| `10 -4` | case 2 | `6` |
| `7 7` | case 3 | `14` |

Example 1 reads t first, then runs the loop t times. Inside, it reads one case and prints its answer right away; the judge compares the whole output only at the end.

**The sum-of-n line.** When each case has its own size n, statements add a promise like this:

```text
1 <= t <= 10^4, 1 <= n <= 2 * 10^5,
the sum of n over all test cases does not exceed 2 * 10^5.
```

It means the **whole input** holds at most 2 * 10^5 numbers in total: one big case, or 10^4 small ones. Reading each number once is fast. But a loop up to 2 * 10^5 inside **every** case would run 10^4 * 2 * 10^5 = 2 * 10^9 steps: TLE. In each case, work with that case's n, never with the largest n.
