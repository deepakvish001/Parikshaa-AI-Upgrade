## Problem

**Find the richest right and down path that changes direction at most k times.**

```text
Input   Output
3 3 1   8
1 2 3
0 9 1
4 0 1
```

With one turn only the two border paths exist, and the upper one gives 8.

## Understand The Problem

- Both end squares give their bricks too.
- A turn is a change between right and down.
- `-1` appears when even the fewest possible turns exceed `k`.

> **Note:** The richest path often zigzags, so the limit changes the answer a lot.

## Coming Up With The Solution

### Example 1: a tempting middle

In a 2 by 3 yard with rows 0 0 0 and 0 7 0 and one turn, right, down, right passes the 7 but turns twice. Down, right, right turns once and also passes it, giving 7.

**Why this example?** Two paths pass the same prize, but only one respects the handle.

### Brute force

Walk every path and count turns. A 150 by 150 yard has far too many paths.

### Optimal

Two paths on the same square are different if their last move or their turn count differ. So keep a value for each pair of direction and turn count. A right move comes from a right state with the same count, or from a down state with one turn less. A down move is the mirror case. Fill row by row and take the best at the last square.

## Writing The Solution

Read the input, call `mostBricks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brick-cart-limited-turns-run]]

The time complexity is O(r · c · k) and the extra space is O(c · k).

Common mistake: counting the first move as a turn.

**If a rule depends on how you arrived, put that into the state.**
