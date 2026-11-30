Walk the array once and keep 2 numbers:

- `cur`: the best sum of a block that ends at the current index.
- `best`: the best sum seen so far, over all ends.

At each new element `x` there are only 2 choices:

1. **Extend:** add `x` to the block that ends just before it. The new sum is `cur + x`.
2. **Start fresh:** begin a new block at `x`. The new sum is `x`.

Take the bigger one. When is `cur + x` smaller than `x`? Only when `cur` is negative. So the rule is short: **if the old run is negative, drop it and start fresh; otherwise extend.** After that, `best = max(best, cur)`.

Think of Meena again. A run of days with a total loss is like a debt. Carrying a debt into tomorrow never helps tomorrow's total. A run with a total profit is like savings. It always helps, even if tomorrow is a loss.

```text
best = -infinity
for i = 0 to n-1:
    if i == 0 or cur < 0: cur = a[i]          # start fresh
    else:                 cur = cur + a[i]    # extend
    best = max(best, cur)
```

**Why is it correct?** Every block ends at some index. So the best block is the best block that ends at some `i`. Kadane computes cur(i) for every `i`, so it meets the best block at its end. And cur(i) is right at each step. A block that ends at `i` is `a[i]` alone, or a longer block. A longer block is a block that ends at `i - 1`, plus `a[i]`. The best of those uses cur(i-1), which is already right. So by induction from cur(0) = `a[0]`, every cur(i) is right.

Kadane is a tiny dynamic programming. It has 1 state per index, and each state needs only the one before it. So it runs in O(n) time with O(1) extra memory.
