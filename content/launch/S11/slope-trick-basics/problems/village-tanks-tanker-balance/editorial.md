## Problem

**Choose how much each village sends so that all of it is received, with the least diesel.**

```text
Input     Output
3         10
2 -5 -1
4 1 0
5 2
```

Village 1 must send at least 2 loads. They cross the first road of 5 km, so that road costs 10. The second village takes both of them, so nothing crosses the second road.

## Understand The Problem

- `t_i` is positive for sending and negative for receiving.
- Only the loads that cross a road cost diesel.
- The answer is -1 when 0 lies outside [sum of lo, sum of hi].

> **Note:** The loads on road i are exactly the sum of the first i values of t, so the whole problem is about that running sum.

## Coming Up With The Solution

### Example 1: a taker between two givers

Take village 2 that needs 3 loads, and villages 1 and 3 that may each give up to 3, with roads of 4 and 1 km. Taking all 3 from village 3 costs 3, and taking from village 1 would cost 4 a load. So the answer is 3.

**Why this example?** The cheaper giver is behind the taker, so a choice made from left to right cannot know it.

### Brute force

A table over every possible number of loads on each road. There are up to 5 · 10^7 such numbers per road, far too many.

### Optimal

Let F(x) be the cheapest cost of the first i villages with x loads leaving village i. F is convex. A village with range [lo, hi] replaces F(x) by the minimum of F(x - t): the falling side shifts by lo and the rising side by hi, and the flat bottom grows wider. Keep the breakpoints in a left max-heap and a right min-heap with lazy shifts. The road adds g times |x|: push weight g at 0 on each side and move g of weight across, adding the distance each unit moves. Two breakpoints of huge weight at 0 at the start say that nothing enters village 1. At the end read F(0).

## Writing The Solution

Read the input, call `tankerCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-tanks-tanker-balance-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: returning the minimum of F instead of F(0), or forgetting that the starting function is only allowed at x = 0.

**A range of choices is a shift of the two halves of a convex function.**
