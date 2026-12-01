Let us run the three-colour partition by hand on Meena's tray: `2 0 1 2 1 0 0`. The program prints 1 line per step: the value at `mid`, the move, and the tray after it.

| step | low | mid | high | a[mid] | move | tray after |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 6 | 2 | swap with high, high-- | 0 0 1 2 1 0 2 |
| 2 | 0 | 0 | 5 | 0 | swap with low, low++ mid++ | 0 0 1 2 1 0 2 |
| 3 | 1 | 1 | 5 | 0 | swap with low, low++ mid++ | 0 0 1 2 1 0 2 |
| 4 | 2 | 2 | 5 | 1 | mid++ | 0 0 1 2 1 0 2 |
| 5 | 2 | 3 | 5 | 2 | swap with high, high-- | 0 0 1 0 1 2 2 |
| 6 | 2 | 3 | 4 | 0 | swap with low, low++ mid++ | 0 0 0 1 1 2 2 |
| 7 | 3 | 4 | 4 | 1 | mid++ | 0 0 0 1 1 2 2 |

After step 7, `mid` is 5 and `high` is 4, so the loop stops: 7 steps for 7 bangles.

Watch steps 1 and 2. After the swap with `high`, `mid` stays at index 0, so the 0 from the end is checked in step 2. Step 5 is the same case. If `mid` moved on after such swaps, the tray would end as `0 0 1 0 1 2 2`, with a 0 stuck in the middle. Steps 2 and 3 swap a cell with itself, because `low` equals `mid`. That is harmless.

In the player, the faded cells are the parts already final. Before you press play, cover the "move" column and fill it in yourself.
