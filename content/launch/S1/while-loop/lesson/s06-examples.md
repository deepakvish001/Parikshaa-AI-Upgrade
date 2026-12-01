The five examples sit next to the idea each one shows:

| Example | Section | Input | Output | The idea |
|---|---|---|---|---|
| 1 | the shape of while | `5` | `1 2 3 4 5` | start, condition, change |
| 2 | counter and accumulator | `100` | `5050` | a sum that starts at 0 |
| 3 | counter and accumulator | `100 30` | `3 10` | stop on a condition |
| 4 | taking digits out | `40719` | `5` | `/ 10` until 0, and the n = 0 edge |
| 5 | dry run (below) | `472` | `13` | `% 10` and `/ 10` together |

For each one, before you run it, write a trace table by hand: one row per round, one column per variable. Then run and compare. If your table and the output differ, the table usually shows the exact round where your understanding went wrong.

Then try the edges: Example 1 with 0 and 1, Example 3 with money smaller than the price, Example 4 with 0 and with 7.
