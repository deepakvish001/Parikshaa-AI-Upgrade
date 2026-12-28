## Problem

**Join turns, stretches and slants into one 2 by 2 matrix and move all the points with it.**

```text
Input         Output
1             0.000000 -2.000000 1.000000 0.000000
2 2           0.000000 1.000000
turn 90       -8.000000 3.000000
stretch 2 1
1 0
3 4
```

The turn sends (1, 0) to (0, 1) and (0, 1) to (-1, 0). The stretch doubles x, so the columns are (0, 1) and (-2, 0).

## Understand The Problem

- The columns of a move's matrix are the places where (1, 0) and (0, 1) land.
- Each move works on the map as it is after the earlier moves.
- No moves means the identity, which leaves every point where it is.

> **Note:** Photo editors and games do the same. Ten moves on a million points cost ten tiny products and one large one.

## Coming Up With The Solution

### Example 1: a slant and then a stretch

Slant by 1, then stretch by 2 and 1. The point (1, 1) goes to (2, 1) and then to (4, 1). As a matrix the rows are 2 2 and 0 1, and it sends (1, 1) to (4, 1) too. In the other order the point ends at (3, 1).

**Why this example?** The two orders end at different places, so order is a part of the answer.

### Brute force

Push each point through each move. With 20000 points and 8 moves that is 160000 steps in slow Python.

### Optimal

After move A the point is `A p`, after move B it is `B (A p)`, which is `(B A) p`. So start with the identity and put every new matrix on the left. A row of `points` is a point lying on its side, so multiply by `M.T` on the right to move all of them at once.

## Writing The Solution

Read the input, call `one_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + n) and the extra space is O(n).

Common mistake: Multiplying in reading order, which does the last move first. With only turns the order does not matter, so such a test hides the error.

**The first move stands nearest to the point; every later one goes to its left.**
