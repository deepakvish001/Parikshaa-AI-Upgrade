Let us run Kadane by hand. A juice stall's profit for 8 days, in hundreds of rupees, is `3, -5, 4, -1, 2, 1, -7, 5`, at indexes 0 to 7.

The program prints 1 line per index: the element `x`, the move (fresh or extend), `cur`, `best` and the best block so far.

Watch 3 moments:

- At `i = 1`, `cur` is 3, so we **extend**, even though `x = -5`. `cur` becomes -2, and `best` stays 3.
- At `i = 2`, `cur` is -2, so we **start fresh** at 4.
- At `i = 6`, the -7 makes `cur` -1, but `best` keeps 6 from `a[2..5]`. At `i = 7` we start fresh at 5, and 5 < 6.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 3 | -5 | 4 | -1 | 2 | 1 | -7 | 5 |
| cur | 3 | -2 | 4 | 3 | 5 | 6 | -1 | 5 |
| best | 3 | 3 | 4 | 4 | 5 | 6 | 6 | 6 |

Before you press play, cover the `cur` row and fill it in yourself.
