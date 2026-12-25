## Problem

**Pick one move from each letter so that the courier ends as far from the start as possible.**

```text
Input             Output
2                 20
2 3 0 -1 1
3 1 2 -2 0 0 -1
```

The first letter gives `(3, 0)` and the second `(1, 2)`. The end is `(4, 2)`, with squared distance 20.

## Understand The Problem

- Each letter must give exactly one move, even if every move brings the courier back.
- The end is the sum of the chosen moves.
- The answer is a squared whole number and needs 64 bits.

> **Note:** The farthest point of a set is always a corner of its convex hull, so only corners of the set of all sums matter.

## Coming Up With The Solution

### Example 1: two letters of two moves

Take moves `(1, 0)` or `(-1, 0)`, then `(0, 2)` or `(0, -1)`. The four ends are `(1, 2)`, `(1, -1)`, `(-1, 2)` and `(-1, -1)`. The largest squared distance is 5.

**Why this example?** Each letter's choice depends only on the direction we look in, not on the other letters.

### Brute force

Keep all possible end points. Their number can double with every letter.

### Optimal

In a fixed direction the farthest sum takes the farthest corner of every letter's hull. When the direction turns, one letter at a time moves to its next corner, exactly when the direction is at right angles to that hull edge. So build each hull, start at the sum of the leftmost corners, sort all edges of all hulls by angle and add them one by one. Each point of this walk is a real choice, and the walk passes every corner of the sums.

## Writing The Solution

Read the input, call `farthestSquare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farthest-end-of-the-courier-run]]

The time complexity is O(N log N), N is the total number of moves and the extra space is O(N).

Common mistake: choosing move by move what looks best now. An early choice may point the wrong way.

**To add many point sets, merge the edges of their hulls by angle.**
