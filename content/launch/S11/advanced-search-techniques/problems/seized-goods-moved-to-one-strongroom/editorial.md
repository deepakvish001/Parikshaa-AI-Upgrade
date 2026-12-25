## Problem

**Find the longest run of posts whose boxes fit the budget when moved to one strong room.**

```text
Input     Output
4 5       3 1
1 2 4 9
1 1 1 1
0 1 0 0
```

With the strong room at kilometre 2, posts 1 to 3 cost 3. All four would cost 10.

## Understand The Problem

- The cost is boxes times distance, added over the run.
- The strong room can be far outside the run.
- Positions in the answer are post numbers from 1.

> **Note:** If a run can be cleared with some room, every shorter run inside it can too, with the same room. So a sliding window works.

## Coming Up With The Solution

### Example 1: the median is not allowed

Posts at 0, 10, 11 with one box each, rooms only at 0 and 11. The median is at 10. Room 11 costs `11 + 1 + 0 = 12`, room 0 costs `0 + 10 + 11 = 21`.

**Why this example?** The best room is next to the median, not at it.

### Brute force

Try every run with every strong room. That grows like n to the fourth power.

### Optimal

For a run the cost as a function of the place falls until the weighted median and rises after it. So the best strong room is the last one at or before the median, or the first one at or after it. Prefix sums of `w` and `w * x` give the cost of a run at any place in `O(1)`, and a binary search on the prefix of `w` gives the median. Grow the window on the right and remove posts on the left while both rooms are too expensive.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seized-goods-moved-to-one-stro-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: looking only for strong rooms inside the window.

**Convexity turns many candidate places into two.**
