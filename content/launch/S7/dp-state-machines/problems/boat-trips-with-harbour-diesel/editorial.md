## Problem

**Find the largest earning when every new trip costs diesel once.**

```text
Input      Output
4 5        8
8 -2 6 1
```

Going out on all four days gives a catch of 13 and one diesel payment of 5, so the answer is 8.

## Understand The Problem

- `catch[i]` counts only if the boat is at sea on day `i`.
- `diesel` is paid once per trip, on its first day.
- The answer is never below 0, because the boat may stay in.

> **Note:** A bad day in the middle of a trip may be worth bearing, because leaving again costs diesel again.

## Coming Up With The Solution

### Example 1: a dip worth riding out

Take diesel 10 and catches 20, -1, 20. One trip earns 39 minus 10, which is 29. Two trips earn 40 minus 20, which is 20.

**Why this example?** It shows that dropping every negative day is wrong when a new start is costly.

### Brute force

Try each set of sea days, and count one diesel for each run. There are 2 to the power n sets, far too many for 100000 days.

### Optimal

At the end of a day the boat is in `harbour` or at `sea`. The new `harbour` is the better of yesterday's two totals. The new `sea` adds today's catch to the better of staying at sea, or leaving harbour and paying diesel. Start with `harbour` as 0 and `sea` as impossible.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boat-trips-with-harbour-diesel-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: subtracting diesel on every sea day. It belongs only to the move from harbour to sea.

**Put a cost on the arrow between two states, not on the state itself.**
