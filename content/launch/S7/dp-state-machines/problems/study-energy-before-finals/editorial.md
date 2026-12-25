## Problem

**Find the most marks when studying costs energy and resting gives it back.**

```text
Input     Output
4 2       20
5 6 7 8
```

Studying on days 1, 3 and 4 and resting on day 2 gives 20 marks and never lets energy fall below 0.

## Understand The Problem

- `cap` is the most energy she can hold.
- Studying uses 1 and resting adds 2.
- Marks come only from study days.

> **Note:** Two plans with the same energy tonight have the same future, so only the richer one matters.

## Coming Up With The Solution

### Example 1: where to put the rest

With cap 2 and marks 9, 9, 1, 9, 9, 9 she studies days 1 and 2 and is at 0. Resting on day 3 loses only 1 mark and brings back 2 energy for days 4 and 5.

**Why this example?** It shows that rest should fall on a weak day, which a greedy plan cannot see early.

### Brute force

Try study or rest each day. That is 2 to the power n plans, far too many for 50000 days.

### Optimal

Keep `dp[e]`, the best marks with energy `e`. Start with `dp[cap]` as 0. Each day, from every reachable level, either rest to `min(cap, e+2)` with no marks, or, if `e` is at least 1, study to `e-1` and add `gain[i]`. The answer is the largest value left. The cost is 11 levels per day.

## Writing The Solution

Read the input, call `bestMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:study-energy-before-finals-run]]

The time complexity is O(n · cap) and the extra space is O(cap).

Common mistake: letting energy rise above `cap` when she rests.

**A small resource that goes up and down is a state.**
