Let us peel the set bits of x = 182 = `10110110`, one at a time, lowest first. Each turn of the loop does 3 things. `low = x & -x` finds the lowest set bit as a value. The count of trailing zeros gives its index. Then `x = x & (x - 1)` clears it.

| turn | x before | x in bits | low = x & −x | index | x & (x − 1) |
|---|---|---|---|---|---|
| 1 | 182 | `10110110` | 2 | 1 | 180 |
| 2 | 180 | `10110100` | 4 | 2 | 176 |
| 3 | 176 | `10110000` | 16 | 4 | 160 |
| 4 | 160 | `10100000` | 32 | 5 | 128 |
| 5 | 128 | `10000000` | 128 | 7 | 0 |

The loop runs 5 times, once per set bit, and stops when x is 0. So 182 has 5 set bits, at 1, 2, 4, 5 and 7, and indeed 2 + 4 + 16 + 32 + 128 = 182.

3 things to see in the table:

- **Only the lowest 1 changes.** In each row, x and `x & (x - 1)` differ in exactly 1 bit. Every bit above it stays.
- **The loop runs popcount(x) times**, not 8 times and not 64. For a 64-bit number with few set bits this is much faster than a loop over all the bits. The builtin is faster still.
- **low and the index say the same thing**: low = 2^index in every row. 2 = 2^1, 16 = 2^4 and 128 = 2^7.

The dry-run program prints 1 line before the loop, 1 line per turn and the count at the end. In the player, the cells are the 8 bits of x, bit 7 on the left and bit 0 on the right. The bright cell is the bit that the turn has just cleared, and the variables show x, low, the index and the count so far. Before you press play, cover the last 3 columns of the table and fill them in yourself.
