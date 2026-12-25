## Problem

**Find the last day on which a left-to-right walk with at most w flooded squares exists.**

```text
Input   Output
2 3 1   5
3 6 2
8 4 6
```

With `w = 1` a crossing on day 5 goes through the bottom row, where only the square with 4 is flooded. On day 6 each route meets two flooded squares.

## Understand The Problem

- A flooded square stays flooded.
- Every square stood on counts, the first one too.
- `-1` means the walk never becomes impossible.

> **Note:** If `w` is at least the number of columns, a straight walk is always allowed.

## Coming Up With The Solution

### Example 1: a narrow strip

One row with days 5, 2, 8 and `w = 1`. On day 4 only the middle square is flooded, so the walk costs 1. On day 5 two squares are flooded, so it costs 2. The answer is 4.

**Why this example?** The only path is the row, so the answer is easy to check by hand.

### Brute force

Try the days one by one, and search the grid for each. With 40000 different days that is over a billion squares.

### Optimal

Water only spreads, so if day d works, every earlier day works. Binary search over the sorted flooding days. For one day, find the fewest flooded squares on a crossing: entering a flooded square costs 1, a dry one 0. Start from every square of the left column together. A queue with two ends serves cheap moves first. The first day that fails is where the search stops, and the answer is one less.

## Writing The Solution

Read the input, call `lastDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flooding-field-last-crossing-d-run]]

The time complexity is O(r · c · log(r · c)) and the extra space is O(r · c).

Common mistake: forgetting that the starting square counts, or returning the first failing day itself.

**When things only get harder with time, search the time.**
