## Problem

**Show the board after one tap, opening cells by the game rule.**

```text
Input   Output
3 4     0000
....    0011
....    001*
...*
0 0
```

Cell (0, 0) has no cracker near it, so it shows 0 and opens its neighbours. The spread goes on through other 0 cells. It ends at the cells that show 1 next to the cracker.

## Understand The Problem

- All 8 cells around a cell count, corners included.
- Only a cell showing `0` opens more cells.
- A tap on a cracker changes that one cell into `X`.

> **Note:** A `0` cell has no cracker around it, so opening its neighbours can never open a cracker.

## Coming Up With The Solution

### Example 1: a short strip with one cracker

Take the single row `...*.` and tap the first cell. It shows 0, so the second cell opens and shows 0. That opens the third cell, which touches the cracker and shows 1. The result is `001*.`, and the last cell stays closed.

**Why this example?** It shows the spread stopping at a number, and a safe cell behind the cracker that is never reached.

### Brute force

Open the tapped cell, then scan the whole board again and again and open every closed cell that touches an open 0. On an empty 500 by 500 board tapped at one corner, this takes about 500 scans of 250000 cells.

### Optimal

Each cell needs to be handled once. Put the tapped cell on a stack and mark it as listed. Take a cell, count the crackers in its 8 neighbours and write the count. If the count is 0, add every neighbour that is not yet listed. A numbered cell adds nothing. Every cell enters the stack at most once, so the work is `R · C` times 8.

## Writing The Solution

Read the input, call `openCell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fair-board-one-click-run]]

The time complexity is O(R · C) and the extra space is O(R · C).

Common mistake: adding neighbours from a numbered cell too, or checking only the four sides. Both give a different board.

**Only a zero spreads.**
