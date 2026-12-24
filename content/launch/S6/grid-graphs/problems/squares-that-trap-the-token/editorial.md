## Problem

**Count the empty squares from which the token can never reach the edge of the board.**

```text
Input   Output
3 4     1
.#..
#.#.
.#..
```

The square in row 2, column 2 is surrounded by pegs, so its token cannot move. All other empty squares lie on the edge and can be pushed off.

## Understand The Problem

- An empty edge square is never a trap.
- A move goes by sides only, so two pegs that touch at a corner still close the gap.
- A group of empty squares is either all traps or all free.

> **Note:** The question is about reaching the edge, and moves can be reversed.

## Coming Up With The Solution

### Example 1: a pocket with and without a door

Take a 3 by 4 board with rows `####`, `#..#` and `####`. No empty square is on the edge, so both middle squares are traps and the answer is 2. Remove the peg at the right end of row 2 and the new square is an exit, so the answer becomes 0.

**Why this example?** One peg decides the fate of a whole group, so squares must not be judged one by one from their neighbours.

### Brute force

Search separately from each empty square until it meets the edge. On a large open area the same squares are walked over and over, which grows with the square of the board size.

### Optimal

Turn the question round. Every empty edge square is an exit. Put all of them on one stack at the start and mark them. Spread from there to empty neighbours. Everything marked can get out. The empty squares still unmarked at the end are the traps, so count them. Each square is handled once.

## Writing The Solution

Read the input, call `trappedSquares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:squares-that-trap-the-token-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: starting only from the top and bottom rows and forgetting the two side columns.

**When many places are exits, start from all of them at once.**
