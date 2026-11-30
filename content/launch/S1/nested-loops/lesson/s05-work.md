How many times does the innermost line run? Count the rounds of the inner loop in each outer round, then add them up.

**Full grid.** The outer loop runs n times, and each time the inner loop runs m times. Total: n × m. With n = m, that is n × n. For n = 1000 this is 1000000 rounds.

**Triangle, i < j.** In round i the inner loop runs n − i times. For n = 5 that is 4 + 3 + 2 + 1 + 0 = 10. In general the sum is `n * (n - 1) / 2`, about half of n × n. A quick way to see it: each of the n players meets the other n − 1 players, which gives n × (n − 1) meetings, but every match was counted twice, once from each side.

**Triangle, i <= j.** Add the n pairs (i, i) to the last count: `n * (n + 1) / 2`. For n = 5 that is 15.

Example 3 counts all three with counters instead of formulas. For n = 5 it prints `25 15 10`, which matches. When you doubt a formula, count with a counter for a small n and compare.

Why care? A simple loop round takes a tiny moment, but a judge allows only about 10^8 simple steps per second. For n = 1000 a nested loop over all pairs is fine. For n = 100000 it needs about 5 × 10^9 rounds: TLE. When you see two nested loops, multiply their sizes and check that the result is small enough. The inner loop's counter, `count`, may also need `long long` (C++) or `long` (Java), because n × n can be larger than an `int` can hold.
