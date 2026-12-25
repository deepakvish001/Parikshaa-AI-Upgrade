## Problem

**Split the days into k blocks so that the fewest stretches with sum T lie inside a block.**

```text
Input       Output
4 2 0       2
3 -3 3 -3
```

Every single cut of the four days leaves two stretches with sum 0 inside the blocks, so the answer cannot go below what the best cut gives.

## Understand The Problem

- A stretch counts only if it is fully inside one block.
- With running totals `p`, the stretch from `l` to `r` adds to `p_r - p_(l-1)`.
- `T` may be negative or zero, so the order of the pair matters.

> **Note:** The numbers can be negative, so running totals go up and down and a two pointer count does not work.

## Coming Up With The Solution

### Example 1: a cut that removes a long zero stretch

Take days 2, -2, 5 with T = 0 and two clerks. The only bad stretch is the first two days. Cutting after day 1 separates them, so the answer is 0.

**Why this example?** It shows that a cut helps exactly when it falls inside bad stretches.

### Brute force

Count the cost of every block and try every cut for every prefix and layer. For 20000 days this is billions of steps.

### Optimal

The cost of a block is the number of pairs of running totals inside its window where the later one minus the earlier one is `T`. A cost that counts pairs, each with a non negative price, makes the best start of the last block move only to the right as the block end grows. So solve each layer by divide and conquer on the end. Keep one window with a count table of its totals. Adding at the right looks up `p - T`, adding at the left looks up `p + T`. Across one level of the recursion the window ends move O(n) steps.

## Writing The Solution

Read the input, call `fewestInquiries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:treasury-day-book-clerk-blocks-run]]

The time complexity is O(k·n·log n) and the extra space is O(n).

Common mistake: using `p - T` on both ends of the window, which is right only when `T` is zero.

**Sum conditions become pair conditions, and pair costs keep the best cut monotone.**
