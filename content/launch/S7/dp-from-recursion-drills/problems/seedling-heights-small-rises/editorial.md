## Problem

**Keep as many days as possible so that each kept height rises by 1 to d.**

```text
Input         Output
6 2           4
4 9 5 7 1 8
```

The readings 4, 5, 7 and 8 rise by 1, 2 and 1, all within 2.

## Understand The Problem

- The order of the days cannot change.
- Each kept height is strictly higher than the one before.
- The rise between two kept days is at most d, even if days are skipped between them.

> **Note:** State: the last kept day. Transition: choose the kept day before it. Base case: a day alone has length 1.

## Coming Up With The Solution

### Example 1: a jump in the middle

Take the heights 2, 3, 9, 4 with d = 2. Day 1 has length 1. Day 2 follows day 1, so 2. Day 3, height 9, cannot follow anyone, so 1. Day 4, height 4, follows day 2 and gets 3.

**Why this example?** The tall reading shows that a day with a high value need not help the list at all.

### Brute force

Keep or skip every day. With 2000 days that is far too many lists to try.

### Optimal

Let len[i] be the longest allowed list that ends with day i. Look at every earlier day j. If h[i] − h[j] is at least 1 and at most d, then day i can follow day j, giving len[j] + 1. Take the largest. The list may end on any day, so the answer is the maximum over all i. This is about two million checks.

## Writing The Solution

Read the input, call `longestGrowth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seedling-heights-small-rises-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: returning len of the last day only, or using the usual longest rising list and forgetting d.

**Fix the last element, then ask what may come before it.**
