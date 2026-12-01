A **trace table** has one column per variable that changes and one row per round, filled **after** the round's last line. Example 1 is a loop that is hard to guess but easy to trace. For n = 6:

| i | c | a | b |
|---|---|---|---|
| start | – | 0 | 1 |
| 1 | 1 | 1 | 1 |
| 2 | 2 | 1 | 2 |
| 3 | 3 | 2 | 3 |
| 4 | 5 | 3 | 5 |
| 5 | 8 | 5 | 8 |
| 6 | 13 | 8 | 13 |

The program prints `a`, which is 8. The values of `a` are 0, 1, 1, 2, 3, 5, 8: each is the sum of the two before it (this is the Fibonacci sequence).

Rules for a good trace:

1. Write the starting values as row 0.
2. Do the lines of the body **in order**, using the values just written.
3. Check the condition before each new row; stop when it is false.
4. Use a small input, but one that makes the loop run at least 3 times.
