## Problem

**Join the circle of groups into one with the least total effort.**

```text
Input   Output
3       2
4 1 3
```

The strengths are 4, 1, 3. Joining 1 and 3 costs 2 and makes 4. Joining it with the other 4 costs nothing. The total is 2.

## Understand The Problem

- The first and last groups are also neighbours.
- Effort is the difference of the two strengths, not their sum.
- Every step reduces the number of groups by one.

> **Note:** Equal strengths join for free.

## Coming Up With The Solution

### Example 1: why the wrap matters

Take strengths 1, 5, 1. In a line, the two 1s cannot join each other directly: joining 1 and 5 costs 4, then 6 and 1 cost 5, for 9. In the circle the two 1s are neighbours. Join them for 0 to get 2, then join 2 and 5 for 3. The total is 3.

**Why this example?** It shows that the order around the circle gives more choices.

### Brute force

Try every neighbouring pair, again and again. The number of orders grows like a factorial, far too many for 150 groups.

### Optimal

In any full order, at least one boundary of the circle is never crossed by a join, so the circle can be opened there into a line. Writing the list twice contains every such line as a window of length `n`. For a window, the last join splits it into two parts, and costs the difference of their sums, which prefix sums give at once. Fill windows from short to long, then take the best of the `n` windows of length `n`.

## Writing The Solution

Read the input, call `leastEffort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cricket-circle-merge-gap-cost-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: solving only the list as given, so the first and last groups never meet.

**Open a circle by writing it twice.**
