## Problem

**For every station, find the first busier station on its way to the terminus.**

```text
Input         Output
6             0 3 1 3 1 4
9 4 7 5 8 4
1 3
3 2
2 4
4 6
3 5
```

Station 6 (crowd 4) asks station 4, whose crowd 5 is larger, so the answer is 4. Station 3 is helped by the terminus, crowd 9.

## Understand The Problem

- The terminus is the root of a tree.
- Only stations on the way to it count.
- Equal crowd does not help.

> **Note:** The tree can be one line of 40000 stations, so deep recursion is risky.

## Coming Up With The Solution

### Example 1: a path with equal values

Take a line 1, 2, 3, 4 with crowds 9, 6, 6, 2. Station 2 finds the terminus. Station 3 passes station 2, which is equal, and finds the terminus. Station 4 finds station 3.

**Why this example?** It shows the strict rule and that a nearer equal station replaces the older one for those below.

### Brute force

Walk up from every station. With a long line of falling crowds and many stations hanging at its end, this takes hundreds of millions of steps.

### Optimal

On the way from the root, an ancestor that is not busier than a nearer one is useless below. So the useful ancestors have strictly falling crowds, and binary search finds the last one larger than `crowd[v]`. Put `v` right after it, which cuts off the rest. Only one array cell and the length change, so save both and restore them when you leave `v`. Drive the walk with your own stack, pushing a leave marker before the children.

## Writing The Solution

Read the input, call `busierStation`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-busier-station-towards-t-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting to undo, so one branch sees the stations of another.

**A stack that must go back in time can overwrite one cell instead of popping many.**
