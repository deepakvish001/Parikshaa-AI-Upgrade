## Problem

**For each range of poles, switch off one meter and make the largest distance among the rest as small as possible.**

```text
Input         Output
7 4           5
1 2 3 1 5 6   1
1 7           0
2 4           4
4 5
3 6
```

The poles form two chains of three under pole 1. Over all seven meters, the ends 4 and 7 are 6 apart. Without 4, poles 3 and 7 are still 5 apart, and without 7 poles 4 and 6 are 5 apart. So the answer is 5.

## Understand The Problem

- The group is the poles with numbers `l` to `r`, not a route.
- A switched-off pole still carries the signal.
- Exactly one meter is switched off, so a group of two gives 0.

> **Note:** With one farthest pair `a`, `b`, switching off any other meter keeps both of them, so the spread stays the same.

## Coming Up With The Solution

### Example 1: one very far meter

Take a chain 1-2-3-4-5-6 and the group 1..3: ends 1 and 3, distance 2. Without 1 it is 1, without 3 it is also 1. So the answer is 1. Meter 2 is never worth switching off.

**Why this example?** It shows that the middle meter does not change the spread, while either end does.

### Brute force

Try every meter of the group and measure every remaining pair. A group of 20000 meters has about 200 million pairs for one choice alone.

### Optimal

Only `a` or `b` is worth removing, where `a`, `b` is a farthest pair. For two sets, a farthest pair of their union is one of the two old pairs or uses one end from each. So a sparse table over pole numbers can store the pair of every range of power-of-two length, and two blocks cover any range. The range without `off` is two ranges. Each distance needs a lowest common ancestor, found in constant time with a sparse table over the depth-first order.

## Writing The Solution

Read the input, call `reachAfterOneOff`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:switch-off-one-meter-reach-run]]

The time complexity is O(n log n + q) and the extra space is O(n log n).

Common mistake: trying only one of the two ends.

**To shrink a maximum, you must remove something that makes it.**
