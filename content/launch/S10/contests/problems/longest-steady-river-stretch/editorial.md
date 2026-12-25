## Problem

**For each range of days, find the longest stretch inside it whose highest and lowest readings differ by at most d.**

```text
Input         Output
6 2 1         3
5 6 5 6 9 8   3
2 6
1 3
```

The readings 5, 6, 5, 6 differ by at most 1, but 9 is too far from them.

## Understand The Problem

- The limit is on the whole stretch, not on neighbouring days.
- The stretch must start at l or later and end at r or earlier.
- d is the same for all questions.

> **Note:** Since d never changes, the furthest end of every start can be found once.

## Coming Up With The Solution

### Example 1: one range with a cut stretch

Take readings 1, 4, 4, 4, 4 with d = 0. The furthest ends by position are 1, 5, 5, 5, 5. For the range 1 to 3, the first start that reaches day 3 is day 2, giving 2 days. The start before it, day 1, gives 1 day. The answer is 2.

**Why this example?** The stretch from day 2 really runs to day 5, so it has to be cut at r.

### Brute force

Slide a window across every range again. With 30000 questions on 30000 days this is far too slow.

### Optimal

Let f(i) be the furthest day where a steady stretch from i can end; two pointers with a maximum queue and a minimum queue give all of them. f never decreases. So in a range, the starts with f(i) ≥ r form a suffix beginning at p, and the best of them is r − p + 1. The starts before p end inside the range, so their lengths f(i) − i + 1 are used as they are; take their maximum with a sparse table.

## Writing The Solution

Read the input, call `steadyStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-steady-river-stretch-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: taking the range maximum of all full lengths and capping it with r − l + 1, which trusts a stretch that mostly lies beyond r.

**When ends only move right, a query splits at the first start that hits the border.**
