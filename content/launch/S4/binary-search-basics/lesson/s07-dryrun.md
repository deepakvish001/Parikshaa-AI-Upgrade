Let us run the template by hand. A sleeper coach has 12 booked berths, sorted: `3 8 14 21 27 33 40 46 52 59 65 71`, at indices 0 to 11. We search for 46, which is there, and for 20, which is not. **Which middles does each search look at?**

| search | lo | hi | mid | a[mid] | decision |
|---|---|---|---|---|---|
| 46 | 0 | 11 | 5 | 33 | 33 < 46, go right: lo = 6 |
| 46 | 6 | 11 | 8 | 52 | 52 > 46, go left: hi = 7 |
| 46 | 6 | 7 | 6 | 40 | 40 < 46, go right: lo = 7 |
| 46 | 7 | 7 | 7 | 46 | found at index 7 |
| 20 | 0 | 11 | 5 | 33 | 33 > 20, go left: hi = 4 |
| 20 | 0 | 4 | 2 | 14 | 14 < 20, go right: lo = 3 |
| 20 | 3 | 4 | 3 | 21 | 21 > 20, go left: hi = 2 |
| 20 | 3 | 2 | - | - | lo > hi: return -1 |

Look at 3 things in the table.

- **The middle rounds down.** With lo = 6 and hi = 7, `6 + (7 - 6) / 2` is 6, not 7. In our template that is fine, because both moves skip `mid`.
- **The range always shrinks.** Its size goes 12, 6, 2, 1 for 46, and 12, 5, 2, 0 for 20. A range of 1 cell, `lo 7 hi 7`, is still checked: that is why the loop says `lo <= hi`.
- **The search for 20 ends with `lo = 3`.** 3 values are smaller than 20 (3, 8 and 14), and index 3 is where 20 would be inserted. This is the bonus from the template section, and the insertion point that Java folds into −(3 + 1) = −4.

The dry-run program prints 1 line for every probe and 1 line when a range becomes empty. In the player, the bright cell is `mid`, the faded cells are outside `[lo, hi]` and already thrown away, and the ticked cell is the match. Before you press play, cover the last 3 columns of the table and fill them in yourself.
