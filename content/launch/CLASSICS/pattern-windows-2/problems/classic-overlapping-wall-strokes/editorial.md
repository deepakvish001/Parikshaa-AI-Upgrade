## Problem

**List the painted stretches of the wall with the sum of colours on each.**

```text
Input   Output
3       4
1 6 5   1 4 5
4 9 2   4 6 7
6 8 4   6 8 6
        8 9 2
```

Only stroke 5 covers 1 to 4. Strokes 5 and 2 cover 4 to 6, then strokes 2 and 4 cover 6 to 8, and stroke 2 alone reaches 9.

## Understand The Problem

- A stroke covers `[start, end)`, so the point `end` is not painted by it.
- Every start or end begins a new piece.
- Stretches with no paint are left out.

> **Note:** Colour numbers are different, but two different sets of colours can still have the same sum.

## Coming Up With The Solution

### Example 1: two strokes that follow each other with the same sum

Take strokes `(0, 3, 9)`, `(3, 6, 4)` and `(3, 6, 5)`. The points are 0, 3 and 6. At 0 the sum becomes 9. At 3 it changes by -9 + 4 + 5 = 0, so it stays 9. At 6 it drops to 0. The answer still has two pieces: 0 to 3 and 3 to 6.

**Why this example?** The sum does not change at 3, but the strokes do, so the piece must be cut there.

### Brute force

Sort all ends, and for each neighbouring pair check all strokes. With 12000 strokes there are up to 24000 points, so this is about 300 million checks.

### Optimal

The set of strokes changes only at the ends of strokes. So store, for every such point, how much the sum changes there: plus the colour at a start, minus the colour at an end. Walk the points from left to right. Before applying a point's change, the running sum describes the stretch since the previous point, so write that stretch if the sum is above zero. Keep the point even when its change is zero.

## Writing The Solution

Read the input, call `paintPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-overlapping-wall-strok-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: joining neighbouring pieces with the same sum, or removing points whose change is zero.

**Store only the changes, then one sorted sweep rebuilds the whole line.**
