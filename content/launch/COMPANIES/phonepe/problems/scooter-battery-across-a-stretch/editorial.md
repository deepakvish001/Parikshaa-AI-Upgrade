## Problem

**After road changes, find the battery level at the end of a ride over pieces l to r.**

```text
Input       Output
4 4 10      8
5 -8 9 -2   9
2 1 4 7     0
2 2 3 3
1 3 -2
2 1 4 7
```

The first ride climbs and charges in turn, and the top at cap throws away what does not fit. The change of piece 2 then changes the last ride.

## Understand The Problem

- The level is kept between 0 and cap after every piece.
- The order of the pieces matters.
- Updates change one piece for all later rides.

> **Note:** A plain sum of the stretch is wrong, because losses at 0 or cap are not given back.

## Coming Up With The Solution

### Example 1: two pieces

Take cap 6, pieces 4 and -5, start 3. After the first piece the level is 6, not 7. After the second it is 1. The sum would say 2.

**Why this example?** One loss at the top already changes the answer, so clamping must be part of the structure.

### Brute force

Walk over every piece of a ride. With 25000 rides of 25000 pieces that is more than 600 million steps.

### Optimal

One piece maps a level x to min(high, max(low, x + add)). If f is followed by g, the result has add equal to the two adds, and low and high equal to g applied to the low and high of f. So every range of pieces is three numbers. A segment tree keeps them: an update rebuilds one path, and a ride collects O(log n) nodes and applies them from left to right.

## Writing The Solution

Read the input, call `batteryLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scooter-battery-across-a-stret-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: joining the nodes in the wrong order. Addition of clamped steps is not the same both ways.

**If single steps compose into a small form, a segment tree can store whole ranges of them.**
