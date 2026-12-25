## Problem

**Fill an n by m board with 1 to n * m so that rows, columns and 2 by 2 blocks each have equal totals, with x in a given cell.**

```text
Input       Output
2 4 1 1 6   6 4 7 1
            3 5 2 8
```

The middle value is 4.5. In each column the two numbers are equally far from it, so every column has total 9. The row and block totals are 18.

## Understand The Problem

- Rows are compared only with rows, columns with columns and blocks with blocks.
- Neighbouring blocks overlap: a board has `(n - 1) * (m - 1)` of them.
- One cell is fixed by the guest.

> **Note:** Swapping two rows of the same parity keeps every rule. Swapping rows of different parity does not.

## Coming Up With The Solution

### Example 1: a board of 2 rows and 4 columns

Take the distance numbers 0, 1, 3, 2 for the four columns. Row 0 goes above, below, above, below the middle: 5, 3, 8, 2. Row 1 takes the other side: 4, 6, 1, 7. Both rows have total 18, and the blocks too.

**Why this example?** It shows why the order is 0, 1, 3, 2: `0 - 1 + 3 - 2 = 0`, so the row stays balanced.

### Brute force

Put every unused number in every cell and go back on a wrong total. Boards of about 30 cells are already too slow.

### Optimal

Subtract the average and give the cells chess-board signs. Equal blocks now mean that the board is `a[i] + b[j]`. Let rows `2k` and `2k + 1` share `a = k * m`, so columns balance. Let the columns of each four take 0, 1, 3, 2, so rows balance. Each distance is used once above and once below the middle. If `m` is not divisible by 4, turn the board. To bring `x` to its cell, first swap all neighbours in pairs if the parity is wrong, then swap two lines of equal parity.

## Writing The Solution

Read the input, call `magicBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:magician-board-equal-two-by-tw-run]]

The time complexity is O(n * m) and the extra space is O(n * m).

Common mistake: swapping the row of `x` with the wanted row without looking at parity. The block totals then break.

**A rule on all small blocks often says that the board is a row part plus a column part.**
