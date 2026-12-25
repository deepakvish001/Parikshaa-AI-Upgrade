## Problem

**How do you build a player by ground table of average runs with a correct last row and column?**

```text
Input          Output
1              player fort lake Total
4              ravi - 20.00 20.00
ravi lake 10   sana 50.00 40.00 45.00
ravi lake 30   Total 50.00 26.67 32.50
sana fort 50
sana lake 40
```

Ravi has two lake innings and Sana one, so the lake total averages three innings and gives 26.67.

## Understand The Problem

- A cell is the average of the innings of one player on one ground.
- A total is an average too, over all the innings in that line.

> **Note:** an average of averages gives a different, wrong number when the counts differ.

## Coming Up With The Solution

### Example 1: an uneven player

A player scores `0`, `0`, `0` on the canal ground and `80` at the fort. The cells are 0 and 80. Averaging those two gives 40. But the player made 80 runs in four innings, so the true average is 20. The margin of the pivot table gives 20 because it goes back to the four rows.

**Why this example?** the two ways are far apart only when one cell holds more innings than another.

### Brute force

Keep a list of runs for each cell, each player, each ground and the whole season, then average each list. It is correct and shows clearly that a total is built from innings, not from cells.

### Optimal

`pivot_table` with `aggfunc="mean"` groups the innings by player and ground. With `margins=True` it also groups them by player alone, by ground alone and all together, and places those means in the last column and row, named by `margins_name`. Cells with no innings stay `NaN`.

## Writing The Solution

Read the input, call `average_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: building the totals with `table.mean()`, which treats a cell of one innings like a cell of fifty.

**A total of averages must come from the raw rows.**
