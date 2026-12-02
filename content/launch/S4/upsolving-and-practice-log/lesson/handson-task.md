You keep a hint log for your upsolves: for each problem, the minutes (counted from when you started it) at which you opened each hint. Check the log against the hint-ladder rule of this lesson.

**The rule:** hint 1 only at minute 20 or later, and every later hint at least 15 minutes after the one before it.

**For each problem print 1 line; then print how many problems broke the rule.**

The input is T on the first line (1 ≤ T ≤ 100). Then come T lines, 1 per problem: a name (1 to 20 characters: small letters, digits and `-`), the number of hints k (0 ≤ k ≤ 6), and k minutes t_1 ≤ t_2 ≤ ... ≤ t_k (0 ≤ t_i ≤ 1000).

Each line of the output has 1 of these 3 shapes:

```text
lamp-grid: no hints
tower-sum: ok (hints: 2)
bus-queue: hint 1 too early (gap 12, need 20)
```

The gap of hint 1 is its own minute. The gap of hint i, for i ≥ 2, is its minute minus the minute of hint i - 1. A gap of exactly 20 for hint 1, or of exactly 15 later, is fine. Report only the **first** hint that broke the rule, with need 20 for hint 1 and need 15 for any later hint. The last line is `too early: R of T`, where R is the number of problems (not hints) that broke the rule.

For the 3 problems `tower-sum 2 25 45`, `bus-queue 1 12` and `lamp-grid 0`, the output is the 3 lines above and then `too early: 1 of 3`. For `coin-split 3 30 38 60`, hint 2 came only 8 minutes after hint 1, so its line is `coin-split: hint 2 too early (gap 8, need 15)`.

The starter reads the input; fill in the check and the output. There is a C++ and a Java version with the same tests.
