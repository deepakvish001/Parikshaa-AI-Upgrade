## Problem

**Find the fewest knight moves from (0, 0) to (x, y) on an endless board.**

```text
Input   Output
2 1     1
```

One jump of 2 along and 1 across is exactly (2, 1).

## Understand The Problem

- A move changes one number by 2 and the other by 1.
- Negative squares are normal squares.
- Every square can be reached, so the answer always exists.

> **Note:** The board has no edges, so a plain search needs a stopping rule and a way to stay near the target.

## Coming Up With The Solution

### Example 1: a near square that is not near

Take the target (1, 1). No single jump lands there. Jump to (2, -1), then 1 back along the first number and 2 forward along the second gives (1, 1). The answer is 2, and the path used a negative number.

**Why this example?** Squares close to the start behave unlike far ones, and the path left the positive quarter.

### Brute force

Search from (0, 0) in every direction, level by level, until the target shows up. It is right, but it looks at squares in all four quarters, many of them leading away from the target.

### Optimal

Flipping the sign of x or y mirrors every path, so only (|x|, |y|) matters. A shortest path never needs to go more than 2 squares outside the box from the start to the target, so run breadth-first search inside that box. The first time a square is reached is its fewest move count. An interviewer may next ask for a formula, or for many queries: then fill one table once and answer each query by a lookup.

## Writing The Solution

Read the input, call `fewestKnightMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-chess-club-knight-fewe-run]]

The time complexity is O(m²), m = max(|x|, |y|) and the extra space is O(m²).

Common mistake: forbidding negative squares after taking absolute values. Then (1, 1) needs more moves than it should.

**Fold the plane by symmetry, but keep a small margin around the box.**
