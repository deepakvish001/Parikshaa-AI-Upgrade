## Problem

**For every start, find the earliest minute by which every cavern can have supplies.**

```text
Input   Output
4       10
1 2 1   9
1 1 5   16
2 3 4   16
```

From cavern 1 the sledge for cavern 2 goes first, because 8 minutes of work follow it. The last supplies then arrive at minute 10.

## Understand The Problem

- A crew loads one sledge at a time, but rides go on side by side.
- Each start has its own best orders.

> **Note:** The rest of a sledge is its ride plus all the work beyond it.

## Coming Up With The Solution

### Example 1: taking one sledge out

A crew has three sledges as (load, rest): (5, 9), (1, 6), (2, 4). They end at 14, 12 and 12, so the time is 14. Without the first one, the others end at 7 and 7. The time falls from 14 to 7.

**Why this example?** No subtraction from 14 gives 7. The other sledges decide it, and they have moved.

### Brute force

Try every order at every cavern for every start. With 12 passages at one cavern there are 479 million orders.

### Optimal

If a sledge with a smaller rest is loaded just before one with a larger rest, swapping them never hurts. So load by rest, large to small. First compute this time downwards from cavern 1. Then, at each cavern, sort all its neighbours together, the side of cavern 1 too. For the neighbour at place i, the time without it is the larger of the prefix maximum before i and the suffix maximum after i minus `s_i`. Send that value to the neighbour.

## Writing The Solution

Read the input, call `finishTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cave-supply-every-first-cavern-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the suffix maximum as it is. The sledges after the gap are loaded `s_i` minutes sooner.

**When a child cannot be subtracted, join what stands before it and what stands after it.**
