Let us run opposite-end two pointers by hand. Ira wants 2 pen sets for her voucher of 21, in hundreds of rupees. The sorted prices are `2, 5, 7, 11, 14, 18, 23`, at indexes 0 to 6.

The program prints 1 line per step: `l`, `r`, the sum and the move.

| step | l | r | a[l] + a[r] | compare with 21 | move |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 2 + 23 = 25 | too big | r-- |
| 2 | 0 | 5 | 2 + 18 = 20 | too small | l++ |
| 3 | 1 | 5 | 5 + 18 = 23 | too big | r-- |
| 4 | 1 | 4 | 5 + 14 = 19 | too small | l++ |
| 5 | 2 | 4 | 7 + 14 = 21 | equal | found |

Watch 2 things. First, the sum alone decides which pointer moves. Second, look at step 1. It drops 23 forever, since 23 plus even the smallest price is over 21. The pale cells in the player are the prices already ruled out.

Before you press play, cover the "move" column and fill it in yourself.
