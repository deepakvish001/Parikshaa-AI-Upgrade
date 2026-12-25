## Problem

**Say whether any row, column or box of each board repeats a digit.**

```text
Input       Output
1           YES
5...3....
...7.....
..8......
.........
....5....
.........
.........
........1
.........
```

Six cells are filled and no two that share a row, column or box are equal, so the answer is `YES`.

## Understand The Problem

- `.` is an empty cell and is skipped.
- A box is one of the nine 3 by 3 blocks, not any 3 by 3 window.
- The board need not be solvable.

> **Note:** Every filled cell joins one row, one column and one box, so remember three things per digit.

## Coming Up With The Solution

### Example 1: two equal digits that share only a box

Put 1 at row 0, column 0 and at row 1, column 1. They have different rows and columns. Both get box 0, so the second one finds 1 there, and the board is not clean.

**Why this example?** A solution that checks only rows and columns would wrongly say yes here.

### Brute force

Build each of the 27 groups as a list and compare its size with the size of its set. It is correct, but reads each cell three times and needs three pieces of code.

### Optimal

Walk the 81 cells once. For a digit, find box = r / 3 * 3 + c / 3. If the row, column or box already holds it, answer no. Otherwise record it in all three.

## Writing The Solution

Read the input, call `isClean`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-school-board-repeated-run]]

The time complexity is O(81) per board and the extra space is O(81).

Common mistake: a wrong box number such as r / 3 + c / 3, which mixes different boxes.

**One pass, three memories: row, column, box.**
