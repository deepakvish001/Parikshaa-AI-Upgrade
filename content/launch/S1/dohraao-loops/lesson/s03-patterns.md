| Clue in the story | Tool |
|---|---|
| "n times", "from 1 to n" | `for` |
| "until", "as long as", count not known | `while` |
| "at least once", a menu that repeats | `do-while` |
| "the digits of n", "reverse", "how many digits" | `while (n > 0)` with `% 10` and `/ 10` |
| "the first one that", "stop when" | `break`, often with a flag |
| "skip the ones that", "ignore" | `continue` |
| rows and columns, a grid, all pairs | nested loops |
| "T test cases follow" | an outer loop, reset inside |

**The trace table.** Before you submit, or when the answer is wrong, take a small input and fill a table: one column per variable, one row per pass. Example 3 below has one as a slider. Then ask three questions:

1. **First pass:** are the starting values right?
2. **Last pass:** does the loop stop at the right moment, not one pass early or late?
3. **Count:** how many rows did you write? Is that the number of passes you wanted?

**A worked pattern: nested loops + a condition.** Print an n by n square: `#` on the border, `.` inside. Rows outside, columns inside. A cell is on the border when `i == 1 || i == n || j == 1 || j == n`. For 4 the middle rows are `#..#`. Edges: n = 1 prints one `#`, and n = 2 has no inside at all.
