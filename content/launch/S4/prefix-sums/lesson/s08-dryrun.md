Let us run a small program by hand. An auto-rickshaw driver notes his rides in 5 hours: 4, 2, 7, 1, 5. The program fills `pre` from left to right and prints each new entry. Then it answers 2 queries: hours 2 to 4, and hours 1 to 5.

Watch 2 things in the frames. First, each `pre[i]` uses only `pre[i-1]` and `a[i]`: 1 addition, and never a loop back. Second, the queries do not touch `a` at all. They read 2 cells of `pre` and subtract.

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | - | 4 | 2 | 7 | 1 | 5 |
| pre[i] | 0 | 4 | 6 | 13 | 14 | 19 |

Query (2, 4) is `pre[4] - pre[1]`, that is 14 - 4 = 10, and 2 + 7 + 1 = 10 agrees. Query (1, 5) is `pre[5] - pre[0]`, that is 19, the whole total.

Before you press play, guess each printed line. Then check yourself, frame by frame.
