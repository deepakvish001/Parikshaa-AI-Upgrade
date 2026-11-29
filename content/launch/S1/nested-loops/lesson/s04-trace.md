A trace table for a nested loop has one row for **each check of the inner condition**. Write the outer variable, the inner variable, whether the check is true, and what happens. Here is Example 2 for n = 4:

| i | j | j <= 4? | what happens |
|---|---|---|---|
| 1 | 2 | yes | print 1 2, count = 1 |
| 1 | 3 | yes | print 1 3, count = 2 |
| 1 | 4 | yes | print 1 4, count = 3 |
| 1 | 5 | no | inner loop ends, i becomes 2 |
| 2 | 3 | yes | print 2 3, count = 4 |
| 2 | 4 | yes | print 2 4, count = 5 |
| 2 | 5 | no | inner loop ends, i becomes 3 |
| 3 | 4 | yes | print 3 4, count = 6 |
| 3 | 5 | no | inner loop ends, i becomes 4 |
| 4 | 5 | no | the inner loop runs 0 times |

Then `i` becomes 5, the outer check `i <= 4` fails, and the program prints the count, 6.

Two things are easy to miss. First, every time `i` changes, `j` **starts again**, from `i + 1`. Second, the last outer round, i = 4, does nothing: `j` starts at 5, and 5 <= 4 is false at once. An inner loop that runs zero times is normal, not a bug.
