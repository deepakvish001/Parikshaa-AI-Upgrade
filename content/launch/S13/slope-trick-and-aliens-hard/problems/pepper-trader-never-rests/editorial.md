## Problem

**Move exactly `step` km every day and keep the sum of the distances to the daily posts as small as possible.**

```text
Input        Output
5 2          12
-2 5 7 1 9
```

The nights 2, 4, 6, 4, 6 are all one step of 2 apart. Their distances to the posts are 4, 1, 1, 3 and 3, which is 12.

## Understand The Problem

- He can never stay at the same mark for two nights.
- After day `i` his mark has the same remainder modulo `2 · step` as `i · step`.
- Posts may lie at marks he can never reach.

> **Note:** With "at most `step`" in place of "exactly `step`" two plain heaps would do.

## Coming Up With The Solution

### Example 1: a post that stays at 0

Take step 3 and posts 0, 0. After day 1 he is at 3 or -3 and pays 3. After day 2 he can be back at 0 and pays 0. The total is 3, while a trader who may rest pays 0.

**Why this example?** It shows why the plain slope trick answers too little.

### Brute force

Keep a cost for every mark he can reach. After day `i` there are `i + 1` of them, about 5 · 10^9 steps for 100000 days.

### Optimal

On one day only the marks of one grid with width `2 · step` count. On this grid the least cost is convex, and a day's move takes the better of two neighbours, so the falling part shifts by `-step` and the rising part by `+step`. The distance to a post between `lo` and `hi` bends at both. Times `2 · step` it is `(hi - post) · |x - lo| + (post - lo) · |x - hi|`. So keep bend points with weights in two heaps. A wall of huge weight at 0 fixes the start.

## Writing The Solution

Read the input, call `porterCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pepper-trader-never-rests-run]]

The time complexity is O(n · step · log n) and the extra space is O(n · step).

Common mistake: moving the post to the nearest grid mark. The slope between `lo` and `hi` would be wrong.

**If a function is not convex on all numbers, look for a grid on which it is.**
