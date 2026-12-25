## Problem

**Pick new minutes with every gap in its window and the smallest total change cost.**

```text
Input    Output
4        13
10 1 1
6 2 2
9 1 1
20 1 3
2 4
1 2
3 5
```

The setting 8, 10, 11, 16 costs 2 + 8 + 2 + 4 = 16, but 5, 7, 9, 14 costs only 5 + 2 + 0 + 6 = 13.

## Understand The Problem

- `p_i` is the price of one minute earlier, `q_i` of one minute later.
- The window is about the new minutes only.
- New minutes can be any whole numbers.

> **Note:** With one lock the answer is 0. The cost can pass 32 bits.

## Coming Up With The Solution

### Example 1: two locks

Old minutes 0 and 10, prices 1 and 1 for the first and 3 and 3 for the second, window 0 to 4. Moving the first later is cheaper, so set 6 and 10: cost 6.

**Why this example?** It shows that an earlier choice must change after a later lock arrives.

### Brute force

For every lock try every minute and every gap. With minutes up to millions this is far too slow.

### Optimal

Let f(x) be the least cost when the latest lock is at x. It is convex and piecewise linear. For the next lock, g(x) is the smallest f(y) with y between x-b and x-a: the part left of the minimum moves right by a, the part right of it moves by b. Then add `p·max(0, t-x) + q·max(0, x-t)`. Keep the slope changes left of the minimum in a max-heap and the rest in a min-heap, with a weight each and one lazy shift per heap. Adding q: while the largest left point is above t, move up to q weight of it to the right, add weight times distance to the answer, and put the same weight at t on the left. Adding p is the mirror.

## Writing The Solution

Read the input, call `leastCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:retiming-the-vault-time-locks-run]]

The time complexity is O(n · c · log n), c = 100 is the largest price and the extra space is O(n · c).

Common mistake: moving a whole breakpoint when the price is smaller than its weight.

**A window between neighbours just stretches the flat bottom of a convex cost.**
