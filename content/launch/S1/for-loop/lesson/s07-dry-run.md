**Example 5: a doubling series.** A savings plan puts in 1 rupee on day 1, 2 on day 2, 4 on day 3, doubling every day. How much after n days? For n = 5: 1 + 2 + 4 + 8 + 16 = 31.

| i | term added | total after | term after |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 3 | 4 |
| 3 | 4 | 7 | 8 |
| 4 | 8 | 15 | 16 |
| 5 | 16 | 31 | 32 |

The order of the two lines inside the loop matters: **add first, then double**. If you double first, the series becomes 2 + 4 + 8 + 16 + 32 = 62. Notice also that the total after n days is always one less than the next term (31 = 32 − 1): a pattern you can use to check your answer.
