## Problem

**For every stand, find the fastest time for the news to reach all marshals when it starts there.**

```text
Input       Output
5           8 10 7 9 9
2 1 3 1 1
1 2
1 3
3 4
3 5
```

From stand 3 in sample 1, the slowest side is through stand 1 (3 more minutes), so it is called first. Stand 3 finishes at 3 minutes of marking plus 4, which is 7.

## Understand The Problem

- A marshal can make only one call a minute, but different marshals call at the same time.
- A marshal with nobody to call adds no time.
- The answers stay below about 5 million, so 32 bits are enough.

> **Note:** The answer is different for each start, because both the calls and the chart times change direction.

## Coming Up With The Solution

### Example 1: a centre with three sides

A marshal with `d = 1` has three sides that need 0, 4 and 2 more minutes after they hear. Sorted downwards: 4, 2, 0. Calls end at minutes 2, 3 and 4 after the news, so the sides finish at 6, 5 and 4. He is done at 1 + max(4+1, 2+2, 0+3) = 6.

**Why this example?** The order of calls changes the answer, and the slowest side goes first.

### Brute force

Solve the tree again from each start. At 50000 stands this is about 2.5 billion steps.

### Optimal

For one start, the time of a stand is `d` plus the largest `t_i + i`, with the sides sorted from large to small (swapping two calls in the wrong order never helps). A stand with no side gives 0. Compute this bottom-up from stand 1. Then walk top-down: at each stand sort all sides, including the parent's, and store prefix and suffix maxima of `t_i + i`. The answer uses the whole prefix. For a child at place `i`, drop it: the prefix before stays, the suffix after moves one place earlier, so it loses 1. This gives the parent side of that child. O(n log n).

## Writing The Solution

Read the input, call `spreadTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:field-phones-news-from-any-sta-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Forgetting to subtract 1 from the suffix after removing one side, or charging chart time to a marshal who calls nobody.

**With rerooting, "all neighbours except one" is a prefix and a suffix of a sorted list.**
