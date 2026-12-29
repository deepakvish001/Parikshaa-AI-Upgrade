**For each of `q` starting places, find the smallest total that is sure whatever the wind does.** Places on a canal are integers, negative ones too. There are `n` days, each in this order:

1. You row an integer number of metres from `0` to `m[i]`, left or right.
2. The wind pushes the boat an integer number of metres from `0` to `d[i]`, left or right. You learn the push only afterwards.
3. You pay `1` rupee per metre between the boat and `a[i]`.

The boat stays there for the night. All `m`, `d`, `a` are known in advance.

For start `s`, a total `T` is **sure** if you can row so as to pay at most `T` in the season, **whatever the wind does**.

Write `boatCosts(n, m, d, a, starts)` (in Python and C: `boat_costs`) that gives the answers in order.
