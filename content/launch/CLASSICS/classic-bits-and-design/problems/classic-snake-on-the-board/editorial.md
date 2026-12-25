## Problem

**Simulate the snake and print the score after each move until it crashes.**

```text
Input     Output
3 3 2 5   1
0 1       2
1 1       2
RDLLU     -1
```

The snake goes right and eats the first sweet, goes down and eats the second, moves left, and the next move goes off the board.

## Understand The Problem

- Only the next sweet in the list is on the board.
- Eating keeps the tail where it is; otherwise the tail cell is freed first.
- Leaving the board or hitting the body ends the game with -1.

> **Note:** Moving into the cell the tail has just left is safe. This single order of steps decides many answers.

## Coming Up With The Solution

### Example 1: a square of four cells

Let the snake of length 4 fill a 2 by 2 board, with the tail next to the head. The head moves onto the tail cell. No sweet is there, so the tail leaves first, and the move is safe. The snake can go round like this for ever.

**Why this example?** It is the case where checking in the wrong order gives a false crash.

### Brute force

Keep a list of cells and search it on every move. With a snake of 50000 cells and 100000 moves this is billions of steps.

### Optimal

A move adds a head and, unless eating, removes a tail, so a deque fits. A set of the same cells, or a grid of flags, answers whether a cell is taken in constant time. For each move find the new head, decide whether it eats, free the tail if not, then test the walls and the flag, and only then add the head.

## Writing The Solution

Read the input, call `playSnake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-snake-on-the-board-run]]

The time complexity is O(m + f + R·C) and the extra space is O(R·C).

Common mistake: testing the new head against the body before removing the tail.

**Keep the order in a queue and the membership in a set.**
