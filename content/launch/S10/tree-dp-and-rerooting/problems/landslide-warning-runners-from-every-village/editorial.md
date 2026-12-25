## Problem

**For every starting village, find the earliest minute by which all villages are warned.**

```text
Input   Output
4       7 8 12 12
1 1 2
1 5 3
```

From village 1 there are two ways, each needing 5 minutes after the briefing. The second runner leaves at minute 2, so the last village is warned at minute 7.

## Understand The Problem

- A village briefs one runner per minute.
- Runners walk at the same time as each other.
- Each village is asked as the start, on its own.

> **Note:** The warning never goes back to the village it came from.

## Coming Up With The Solution

### Example 1: three neighbours of different length

A village has three sides needing 8, 7 and 2 minutes after the briefing. In that order they finish at 9, 9 and 5, so the time is 9. The order 2, 7, 8 finishes at 11.

**Why this example?** It shows that the slowest side must get the first runner.

### Brute force

For each start, try every order at every village. A village with many neighbours makes this impossible.

### Optimal

Let the value of a neighbour be the walk plus the time its side needs. Sending in decreasing order is best: swapping a smaller value ahead of a larger one never helps. So the time of a village is the largest of `position + value`. Compute it bottom-up. For rerooting, each child needs its parent's time without that child. In the parent's sorted list, items before the removed one keep their position, and items after it move up by one, so take the prefix maximum and the suffix maximum minus 1. Add the walk and push it down. Sorting costs O(n log n) in total.

## Writing The Solution

Read the input, call `warningTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:landslide-warning-runners-from-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping the suffix maximum without subtracting 1 after removing a neighbour.

**When one item leaves a sorted line, only those behind it move, and all by the same step.**
