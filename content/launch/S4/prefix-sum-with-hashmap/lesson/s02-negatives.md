In S4 `sliding-window-variable` you found stretches with a window: grow on the right, shrink from the left while the total is too big. That works only because every value was 0 or more. Then a longer window never has a smaller total, so "too big" means "shrink".

With negative values this breaks. A tea stall in Nagpur writes down its daily profit, in hundreds of rupees: `5 -2 3 -3 2 4 -1 -3 3`. A loss day is negative. **How many stretches of days have a total profit of exactly 5?**

The window reads 5 at day 1, counts it, then adds -2 and 3 to reach 6. Now it shrinks and drops day 1. But the stretch from day 1 to day 5 also totals 5: `5 - 2 + 3 - 3 + 2`. The window threw day 1 away too early, because a later loss could have brought the total back down. The window counts 1 stretch. The true answer is 7.

The prefix sum does not care about signs. Let `pre[r]` be the total of days 1 to r, with `pre[0] = 0`. The total of days l to r is `pre[r] - pre[l-1]`, for any values. So:

- the stretch l..r has total k
- exactly when `pre[r] - pre[l-1] = k`
- exactly when `pre[l-1] = pre[r] - k`.

So at day r we do not search for l. We ask: **how many earlier prefixes equal `pre[r] - k`?** A hash map from prefix to count answers that at once.

| day r | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| profit | 5 | -2 | 3 | -3 | 2 | 4 | -1 | -3 | 3 |
| `pre[r]` | 5 | 3 | 6 | 3 | 5 | 9 | 8 | 5 | 8 |

The prefix goes up and down. That is fine: we only compare equal values. For example, `pre[9] = 8` and `pre[9] - 5 = 3`, which appeared at days 2 and 4. So the stretches 3..9 and 5..9 both total 5.

> **Note:** A window is still the better tool when all values are 0 or more: O(1) memory and no hashing. Reach for the prefix + map when the values can be negative, or when the condition is "exactly k" and the counts matter.
