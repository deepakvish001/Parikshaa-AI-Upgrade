## Problem

**Count the ways to pay exactly s when each stamp kind has a limited stock.**

```text
Input   Output
4 6     4
1 2
2 2
3 1
4 1
```

With stamps 1 (two), 2 (two), 3 (one) and 4 (one), the sum 6 is made as 4+2, 4+1+1, 3+2+1 or 2+2+1+1.

## Understand The Problem

- A way is a list of how many stamps of each kind are used.
- No kind may go over its stock.
- Kinds with the same value are still separate kinds.

> **Note:** The stock can be as large as the sum itself, so trying every number of stamps is expensive.

## Coming Up With The Solution

### Example 1: two kinds and a small sum

Take stamps of 1 rupee with stock 3 and of 2 rupees with stock 2, and s equal to 4. The ways are: two stamps of 2; one stamp of 2 and two of 1. Four stamps of 1 are not possible because only 3 are left. So the answer is 2.

**Why this example?** The stock removes exactly one way that an endless drawer would allow.

### Brute force

For every kind and sum, add the old counts for 0, 1, 2 and more stamps. With 100 kinds, sum 10000 and value 1 this is about 5 billion steps.

### Optimal

When a kind joins, the new count of a sum t is the total of the old counts at t, t - v, t - 2v and so on, down to c stamps. These sit v apart, so first build a running total along steps of v. Then the window is the running total at t minus the running total at t - (c+1)v. Each kind costs one pass or two over the sums.

## Writing The Solution

Read the input, call `countPostage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-counter-limited-stamp-she-run]]

The time complexity is O(n · s) and the extra space is O(s).

Common mistake: using c times v as the window width. The window must hold c + 1 terms, from no stamp to c stamps.

**A limited coin is a sliding window over the unlimited one.**
