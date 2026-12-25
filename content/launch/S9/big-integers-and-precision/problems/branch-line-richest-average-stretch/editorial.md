## Problem

**For every station find the length of the best average stretch going towards station 1.**

```text
Input       Output
5           1 2 1 3 1
4 1 5 2 6
1 2 2 1
```

Station 4 hangs from 2, which hangs from 1. The gains upwards are 2, 1, 4, so the averages are 2, 1.5 and 7/3.

## Understand The Problem

- A stretch starts at `v` and goes only towards station 1.
- `gain[i]` may be negative.
- On equal averages the longer stretch is taken.

> **Note:** With gains near `10^12`, two averages may differ only after the sixteenth digit.

## Coming Up With The Solution

### Example 1: one line of four stations

Take gains 2, 9, 1, 8 in a line. At station 4 the averages going up are 8, 4.5, 6 and 5, so the best is station 4 alone. At station 3 they are 1, 5 and 4, so two stations are best.

**Why this example?** A small station can stay in the answer only when a rich one is behind it, so the best length jumps.

### Brute force

Walk up from every station and compare each average. A line of 20000 stations with 20000 leaves needs about 400 million steps.

### Optimal

Let `S(v)` be the sum from station 1 to `v`, and give `v` the point (depth, S). The average of a stretch is the slope from an earlier point to this one. The largest slope comes from the last point of the lower convex chain of the earlier points. Pop a point while the slope before it is at least the slope after it; this also keeps the longest on ties. In a tree, popping cannot be repeated cheaply, so binary search the cut, write `v` there, note the old entry and size, and restore them on leaving. Compare slopes by cross multiplication in `__int128`, up to about `3 × 10^21`.

## Writing The Solution

Read the input, call `bestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:branch-line-richest-average-st-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: popping one by one inside a tree, or forgetting to restore.

**One overwrite and one size are enough to undo a stack.**
