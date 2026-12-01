Let us fill the table of subset sums for 3 items that weigh 4, 7 and 2. Item i is bit i. The rule is `sum[m] = sum[m ^ low] + w[i]`, where low is the lowest set bit of m and i is its index. We start with `sum[0] = 0` and go m = 1, 2, ..., 7.

| m | bits | low | item i | m ^ low | sum[m] |
|---|---|---|---|---|---|
| 1 | `001` | 1 | 0 | 0 | 0 + 4 = 4 |
| 2 | `010` | 2 | 1 | 0 | 0 + 7 = 7 |
| 3 | `011` | 1 | 0 | 2 | 7 + 4 = 11 |
| 4 | `100` | 4 | 2 | 0 | 0 + 2 = 2 |
| 5 | `101` | 1 | 0 | 4 | 2 + 4 = 6 |
| 6 | `110` | 2 | 1 | 4 | 2 + 7 = 9 |
| 7 | `111` | 1 | 0 | 6 | 9 + 4 = 13 |

The table ends as 0, 4, 7, 11, 2, 6, 9 and 13. Check 1 by hand: mask 6 is items 1 and 2, and 7 + 2 = 9.

3 things to see in the table:

- **The look-up is always to the left.** `m ^ low` is smaller than m, so it was filled earlier. That is why a plain loop from 1 upward works, with no recursion.
- **Every odd m uses item 0.** The lowest bit of an odd number is bit 0, so the row looks at m − 1. Even masks drop a higher item.
- **1 step per mask.** The slow way would look at 3 bits for each of the 8 masks. Here each mask costs 1 addition. For n = 20 that is about 10^6 steps instead of 2 · 10^7.

The dry-run program prints 1 line for sum[0], 1 line per mask and the whole table at the end. In the player, the cells are the 8 entries of the table, from sum[0] on the left to sum[7] on the right. The bright cell is the entry just filled. The bits of m are shown too, with bit 2 on the left. Before you press play, cover the last column of the table above and fill it in yourself.
