Let us run a small difference array by hand. A book fair runs for 6 days. Volunteers sign up in 3 groups: 3 people on days 2 to 4, 2 people on days 1 to 3, and 5 people on days 4 to 6.

The program marks each group in `d` and prints `d`. Then it walks over `d` with a running sum and prints the volunteers on each day.

Watch 2 things. An update touches only 2 cells of `d`, however long its range is. And the last group ends on day 6 = `n`, so its `-5` lands in `d[7]`, the extra cell.

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| d[i] at the end | 2 | 3 | 0 | 3 | -3 | 0 | -5 |
| volunteers | 2 | 5 | 5 | 8 | 5 | 5 | - |

Check day 4: the groups of 3 and 5 are both there, 3 + 5 = 8. Before you press play, guess `d` after each update.
