**Upsolving** means solving, after the round, the problems you missed in it. Most learning happens here. Do it within 24 hours, while you remember what you tried.

1. Try each unsolved problem alone for 20 to 30 minutes.
2. Still stuck? Read only the first hint, and try again.
3. Read the full solution, close it, and write the code yourself in an empty file. Get it accepted.
4. Write 1 error-log row for every WA, TLE or unsolved problem.

**The error log** is 1 table you keep for months:

| Problem | What I tried | The bug or missing idea | The fix | The lesson |
|---|---|---|---|---|
| Neighbour pairs (example 1) | the best `a[i] + a[i + 1]` in `int` | 10^9 + 10^9 overflows | `long long` | a sum of 2 big values needs 64 bits |
| Record days (example 2) | `best = 0`, count `b > best` | readings can be negative | `best = LLONG_MIN` | start below every input |

Once a week, read the lesson column top to bottom. The same few mistakes come back; seeing them together is how they stop.
