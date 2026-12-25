## Problem

**Count the settings in which one rocket is strictly the highest.**

```text
Input   Output
2       9
3 4
```

The limits are 3 and 4, so there are 12 settings. Three of them are ties, (1,1), (2,2) and (3,3). The other 9 win.

## Understand The Problem

- Each rocket chooses its height on its own, from `1` to `a[i]`.
- Only one rocket may have the largest height.
- With one rocket every setting wins.

> **Note:** The other rockets may tie with each other; only the top must be alone.

## Coming Up With The Solution

### Example 1: limits 2, 3 and 3

Winner height 2: all 3 can reach it, the others must be 1, so 3 ways. Winner height 3: the rockets with limit 3 can win, 2 choices of winner. The other limit-3 rocket has 2 choices, the limit-2 rocket has 2, so 2·2·2 = 8. Total 11.

**Why this example?** It has a rocket that cannot be the winner at the last height.

### Brute force

Try every setting and check the top. With large limits the number of settings is astronomical.

### Optimal

Count by the winner's height `v`. Let `c` rockets have a limit of at least `v`. One of them is the winner. Each other of these has `v - 1` choices. Every rocket with a smaller limit is free to take any of its `a[j]` heights. So the ways are `c · (v-1)^(c-1) · P`, where `P` is the product of the smaller limits. Go over `v` in order, updating `c` and `P` from a count of limits.

## Writing The Solution

Read the input, call `countSingleTop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:single-highest-rocket-at-mela-run]]

The time complexity is O(n + A log n), A is the largest limit and the extra space is O(A).

Common mistake: allowing the other rockets to reach height `v`, which counts ties.

**Fix the value of the unique maximum, then every other item is independent.**
