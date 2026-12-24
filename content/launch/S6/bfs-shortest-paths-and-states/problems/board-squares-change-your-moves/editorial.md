## Problem

**Find the fewest moves from `S` to `T` when marked squares change how the token moves.**

```text
Input   Output
3 3     2
SH.
...
..T
```

Walking straight would need 4 moves. Stepping onto H gives the horse jump, and T is one jump away, so 2 moves.

## Understand The Problem

- The mark applies the moment you land, and you cannot refuse it.
- A plain square keeps your old style.
- T may be reached in any style.

> **Note:** The same square can be useful twice, once with each style.

## Coming Up With The Solution

### Example 1: a row with a diagonal mark

Take rows `S..` and `.D.` and `..T`. You walk down, then right onto D. Now you move diagonally: one move down and right lands on T. That is 3 moves, while plain walking needs 4.

**Why this example?** The mark saves one move, and it shows that the style after landing decides the next move.

### Brute force

Sweep the whole board again and again until no number drops. A long corridor needs thousands of sweeps of 40000 squares.

### Optimal

Treat (square, style) as one node, so there are at most 120000 nodes. From a node, try the moves of its style. The new style is the letter of the target square, or the old one if it has no mark. Every move costs 1, so breadth-first search finds the fewest.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:board-squares-change-your-move-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: keeping one visited flag per square. A later visit with another style is then lost.

**If something you carry changes your moves, it belongs in the state.**
