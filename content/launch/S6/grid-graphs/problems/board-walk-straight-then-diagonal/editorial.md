## Problem

**Find the fewest moves from `S` to `E` when straight and slant moves take turns.**

```text
Input   Output
2 3     3
S.E
...
```

Move 1 goes down, move 2 slants up to the middle of the top row, and move 3 steps right onto `E`. No shorter way exists.

## Understand The Problem

- The first move is straight.
- The kind of move depends only on how many moves were made.
- The goal counts whether you land on it by a straight or a slant move.

> **Note:** A square on its own does not say what you can do next.

## Coming Up With The Solution

### Example 1: a square that must be used twice

Take an open 2 by 2 board with `S` top left and `E` below it. One straight move down reaches `E`. Now put `E` at the bottom right. Go down, then slant up to the top right, then down onto `E`: 3 moves. Going right first and slanting to the bottom left then down also takes moves, but never fewer than 3.

**Why this example?** It shows that the goal can be one square away and still need a different route because of whose turn it is.

### Brute force

Keep the set of squares possible after t moves and rebuild it for each t. A long board needs very many values of t, each as large as the board.

### Optimal

Let a state be a square plus the parity of the moves made, so there are only twice as many states as squares. From parity 0 use the four straight steps, from parity 1 the four slant steps, and flip the parity. A queue gives states in order of moves, so the first time you land on `E` is the answer. If the queue empties, print -1.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:board-walk-straight-then-diago-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: keeping one visited mark per square, which throws away the second, useful visit.

**If the rules depend on something besides the place, put that thing into the state.**
