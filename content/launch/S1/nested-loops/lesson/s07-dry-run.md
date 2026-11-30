**Example 5: can n be written as a × a + b × b?** We want the first pair with a <= b. As soon as one pair is found, both loops should stop. But `break` leaves **only the loop it is written in**. So we use a flag, as in the last chapter:

1. Before the loops, `found = false`.
2. In the inner loop, when the pair is found: `found = true`, save the answer in x and y, and `break`. This leaves the `b` loop only.
3. Right after the inner loop, still inside the outer loop: `if (found) break;`. This leaves the `a` loop.

The loop conditions also save work. The outer loop stops when a × a is more than n, and the inner loop stops when a × a + b × b is more than n, because a bigger `b` only makes the sum bigger. For n = 13:

| a | b | a × a + b × b | what happens |
|---|---|---|---|
| 1 | 1 | 2 | go on |
| 1 | 2 | 5 | go on |
| 1 | 3 | 10 | go on |
| 1 | 4 | 17 | more than 13: the inner loop ends |
| 2 | 2 | 8 | go on |
| 2 | 3 | 13 | found: inner `break`, then outer `break` |

It prints `2 3`. For n = 25 it prints `3 4`, and for n = 3 it prints `none`.

Remove the line `if (found) break;` and try n = 50. The inner `break` runs at a = 1, b = 7, but the outer loop goes on, and at a = 5 it finds b = 5. Now x and y hold the last pair, not the first. The flag is what turns "leave this loop" into "leave both loops".
