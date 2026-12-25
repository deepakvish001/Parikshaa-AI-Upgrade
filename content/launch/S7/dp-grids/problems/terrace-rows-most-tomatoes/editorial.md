## Problem

**Pick one bed on each terrace, moving at most one bed sideways, for the most kilos.**

```text
Input   Output
3 3     14
4 1 2
1 1 9
7 3 1
```

The beds 2, 9 and 3 are each next to the one before, and they add to 14.

## Understand The Problem

- You pick exactly one bed per terrace.
- The next bed is straight below or one step to a side.
- The start bed is free to choose.

> **Note:** A large bed is useful only if a good route leads to it.

## Coming Up With The Solution

### Example 1: a second terrace

Take top beds `3 6 1` and lower beds `4 2 8`. Bed 0 below can follow 3 or 6, so it gets 4 + 6 = 10. Bed 1 gets 2 + 6 = 8. Bed 2 follows 6 or 1, so 8 + 6 = 14. The answer is 14.

**Why this example?** It shows the three choices and the shorter choice at the edges.

### Brute force

Try all three moves on every terrace. With 300 terraces there are about 3 to the power 299 routes.

### Optimal

The best total ending at a bed is its kilos plus the largest of the totals of the beds that can come before it. Keep one array for the terrace above and build a new one for the current terrace. The answer is the maximum of the last array.

## Writing The Solution

Read the input, call `mostKilos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:terrace-rows-most-tomatoes-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: changing the old array while still reading it, which mixes two terraces.

**Each row needs only the row above it.**
