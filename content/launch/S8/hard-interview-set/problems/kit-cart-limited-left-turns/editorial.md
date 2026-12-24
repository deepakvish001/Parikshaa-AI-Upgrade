## Problem

**Find the fewest moves to T when left turns are limited and turning back is impossible.**

```text
Input   Output
3 3 0   6
S..
##.
T..
```

The cart goes east twice, turns right to go south twice, and turns right to go west twice. That is six moves and no left turn.

## Understand The Problem

- A turn and the step after it are one move.
- Left and right are seen from the cart's own direction.
- The first move is free to choose.

> **Note:** The same cell may be visited more than once, with a different direction.

## Coming Up With The Solution

### Example 1: a corner that needs a left turn

In a 2 by 2 grid with S top left and T bottom right, going east then south uses a right turn: 2 moves. Going south then east would need a left turn. So even with K = 0 the answer is 2.

**Why this example?** It shows that the order of moves decides whether a turn is left or right.

### Brute force

Keep all states possible after t moves and grow t. It repeats old states again and again.

### Optimal

What the cart can do next depends on its cell, its direction and the tokens used. Treat that triple as one point of a graph. Every move costs 1, so breadth first search finds the first time any state stands on T. There are at most 150 · 150 · 4 · 6 states. A wall border around the grid saves the range checks.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kit-cart-limited-left-turns-run]]

The time complexity is O(R · C · K) and the extra space is O(R · C · K).

Common mistake: marking only cells, or cells and directions, as visited. A later state with fewer tokens used may be the only one that can finish.

**When the future depends on more than the position, put that extra thing into the state.**
