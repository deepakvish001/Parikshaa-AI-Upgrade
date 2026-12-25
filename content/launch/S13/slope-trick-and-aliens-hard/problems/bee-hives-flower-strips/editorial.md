## Problem

**Change the numbers of frames as little as possible so that every two neighbours have an allowed sum.**

```text
Input     Output
4         11
9 8 3 8
5 6 8
7 9 10
```

Hives 1 and 2 hold 17 frames but may hold 7, so 10 changes are needed. Hives 3 and 4 hold 11 but may hold 10. That makes 11.

## Understand The Problem

- Every strip limits a sum, not a difference.
- A number of frames is never negative.
- Limits of far strips can fight each other; then the answer is `-1`.

> **Note:** The total number of frames is free.

## Coming Up With The Solution

### Example 1: three hives and a wall

Take 5, 0, 5 with both sums exactly 3. If hive 2 holds `y`, the others hold `3 - y`. The cost is `y + 2 · (2 + y)`, which falls as `y` falls. Below 0 it would be cheaper still, but `y = 0` is the end: cost 4.

**Why this example?** It shows the turn-over and the wall in one place.

### Brute force

Keep a table over all numbers of frames and try every pair of neighbours: 40000 · 10^10 steps.

### Optimal

Let `f(x)` be the least cost when the last hive holds `x`. It is convex. The next hive holds `y` between `low - x` and `high - x`, so `f` is turned over and stretched. The heap of the falling part becomes the heap of the rising part, and lazy shifts by `high` and `-low` do the rest. Then add `|y - now|` as two bend points. At 0 put a bend point of weight `4n`; bend points behind it go to the other heap once and never come back.

## Writing The Solution

Read the input, call `frameMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bee-hives-flower-strips-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: leaving the wall out. Then a hive with -3 frames makes the plan look cheap.

**A limit on a sum is a limit on a difference with the sign of every second value flipped.**
