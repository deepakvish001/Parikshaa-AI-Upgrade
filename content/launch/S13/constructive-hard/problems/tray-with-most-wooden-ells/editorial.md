## Problem

**Place as many L pieces of 4 squares as possible on a tray and show them.**

```text
Input   Output
4 5     4
        4 4 4 3 3
        4 2 2 3 1
        0 2 0 3 1
        0 2 0 1 1
```

The tray has 20 squares, so 5 pieces would have to fill it. That is impossible, and 4 pieces fit.

## Understand The Problem

- The largest number is fixed by the size of the tray, but the pieces have to be shown too.
- A tray with one row or one column holds nothing.

> **Note:** The four squares of a piece are never a block of 2 by 2.

## Coming Up With The Solution

### Example 1: 2 rows and 6 columns

The tray has 12 squares, which looks like 3 pieces. Paint the first row black: 6 black squares. Each piece covers 1 or 3 of them. Three odd numbers have an odd sum, never 6. So at most 2 pieces fit.

**Why this example?** The same colouring settles every tray whose size leaves 4 modulo 8.

### Brute force

Search on the whole tray for each number of pieces. The number of positions explodes on a large tray, above all when the guess is 1 too high.

### Optimal

With `n * m` squares at most `n * m / 4` pieces fit. If `n * m` leaves 4 modulo 8, one side is even. Colour lines across it in turns: half of the squares, an even number, are black, while an odd number of pieces covers an odd number of black squares. So one piece is lost. To reach the bound, note that 2 by 8 and 3 by 8 blocks can be filled completely. Any length from 2 up is a sum of 2s and one 3, so a strip of width 8 can be cut off with nothing lost. Stop when both sides are at most 9 and search there. That search is short because the number of empty squares is known.

## Writing The Solution

Read the input, call `packTray`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tray-with-most-wooden-ells-run]]

The time complexity is O(n * m) and the extra space is O(n * m).

Common mistake: cutting strips until one single row or column is left. Nothing fits there, so stop at a side of 2 to 9.

**A colouring gives the bound, and full blocks reduce a huge case to a small one.**
