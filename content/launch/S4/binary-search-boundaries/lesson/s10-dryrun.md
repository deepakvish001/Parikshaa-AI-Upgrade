Let us run first true and last true by hand. A Chennai cinema has 11 booked seat rows, sorted: `3 5 5 8 8 8 8 11 14 14 20`, at indices 0 to 10. Row 8 appears 4 times. **Where does the block of 8s start, and where does it end?**

| search | lo | hi | mid | a[mid] | ok? | move |
|---|---|---|---|---|---|---|
| first `a[i] >= 8` | 0 | 10 | 5 | 8 | yes | ans = 5, hi = 4 |
| first `a[i] >= 8` | 0 | 4 | 2 | 5 | no | lo = 3 |
| first `a[i] >= 8` | 3 | 4 | 3 | 8 | yes | ans = 3, hi = 2 |
| last `a[i] <= 8` | 0 | 10 | 5 | 8 | yes | ans = 5, lo = 6 |
| last `a[i] <= 8` | 6 | 10 | 8 | 14 | no | hi = 7 |
| last `a[i] <= 8` | 6 | 7 | 6 | 8 | yes | ans = 6, lo = 7 |
| last `a[i] <= 8` | 7 | 7 | 7 | 11 | no | hi = 6 |

Look at 3 things in the table.

- **A match does not stop the search.** Both searches hit an 8 at index 5 on the first probe. The old template would return 5. Here 5 is only the best answer so far, and the search goes on to the left (for first) or to the right (for last).
- **ans and lo meet.** The first search ends with `lo = 3`, `hi = 2` and `ans = 3`. The last search ends with `lo = 7`, `hi = 6` and `ans = 6`, which is `hi`. That is the invariant from the section on first true at work.
- **Not every cell is read.** Index 4 is never probed, yet we know it holds an 8: it lies between 2 cells that hold 8 in a sorted array. The count is 6 − 3 + 1 = 4.

The dry-run program prints 1 line per probe and 1 line for each result. In the player, the bright cell is `mid`, the faded cells are outside `[lo, hi]`, and the ticked cells are the answer. Before you press play, cover the last 3 columns of the table and fill them in yourself.
