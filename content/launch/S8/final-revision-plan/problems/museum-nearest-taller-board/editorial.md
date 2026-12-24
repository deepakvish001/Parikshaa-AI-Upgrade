## Problem

**For every board, name the closest strictly taller board, preferring the left one.**

```text
Input       Output
5           5 1 1 3 -1
5 2 4 1 7
```

For heights 5 2 4 1 7, boards 2, 3 and 4 each have a left and a right choice at the same distance, so the left one is named. Board 1 only has board 5, and board 5 has nobody.

## Understand The Problem

- Boards are numbered from 1.
- Equal height does not count as taller.
- `-1` appears only for boards of the greatest height.

> **Note:** The closest of the two sides is wanted, not the tallest.

## Coming Up With The Solution

### Example 1: a short board between two taller ones

Take heights 6 1 2 9. Board 2 sees 6 one step to the left, so it names board 1. Board 3 sees 9 one step to the right and 6 two steps to the left, so it names board 4.

**Why this example?** The second board shows that the near side wins even when it is on the right.

### Brute force

From every board, step outwards one place at a time. When all boards are equal, each walk crosses the whole hall, about ten billion steps in all.

### Optimal

Split the question by side. Walking left to right, keep a stack of positions whose heights fall. Before adding the new board, pop every board that is not taller than it: the new board is closer to all later ones and at least as tall. The top, if any, is the nearest taller board on the left. Repeat from the right. Then pick the smaller distance, with the left side winning a tie. Each position is pushed and popped at most once.

## Writing The Solution

Read the input, call `closestTaller`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:museum-nearest-taller-board-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: popping only strictly shorter boards, which leaves an equal board on top and names it as taller.

**A two-sided nearest question is two one-sided stacks and one comparison.**
