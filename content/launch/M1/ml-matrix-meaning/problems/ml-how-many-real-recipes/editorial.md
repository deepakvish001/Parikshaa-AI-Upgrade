## Problem

**Find the recipes that are not a mix of the recipes above them.**

```text
Input   Output
1       2 1 3
4 3
1 2 0
2 4 0
0 1 1
1 3 1
```

Row 2 is 2 times row 1 and row 4 is row 1 plus row 3, so only rows 1 and 3 are new.

## Understand The Problem

- Any amounts are allowed in a mix, also negative ones.
- A leftover is measured against the row as it was written, not against 1.
- There are never more new recipes than powders.

> **Note:** The count does not depend on the order of the notebook. Which rows are called new does.

## Coming Up With The Solution

### Example 1: three short recipes

Rows (2, 4), (1, 5), (3, 9). Row 1 is new; its largest number is 4, in the second powder. Take 5/4 of it out of row 2: (-1.5, 0) is left, new. Take 9/4 out of row 3: (-1.5, 0). Take out row 2's leftover once: nothing is left.

**Why this example?** No row is a multiple of another, yet the third is not new.

### Brute force

Exact fractions never round, but their digits grow with every step, and the loops of plain Python are hopeless for a table of 500 by 400.

### Optimal

Copy the table and note each row's largest absolute number. Go down the rows. If the leftover passes the line, the row is new: choose its largest leftover as the pivot and take the right amount of this row out of all rows below in one array step. After that the pivot's column is 0 below.

## Writing The Solution

Read the input, call `new_recipes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m r n) and the extra space is O(m n).

Common mistake: Comparing with a fixed small number. A recipe in micrograms is then lost, and one in tonnes may leave dust that looks real.

**Small only means something next to the size you started from.**
