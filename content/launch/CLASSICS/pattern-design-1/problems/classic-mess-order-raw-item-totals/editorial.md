## Problem

**Multiply two tables that are given only by their non-zero cells.**

```text
Input       Output
2 3 2 3 4   3
1 1 2       1 1 9
1 3 1       1 2 -2
2 2 3       2 2 15
1 1 4
2 2 5
3 1 1
3 2 -2
```

Cell (1, 1) collects two terms, one through dish 1 and one through dish 3. Cells (1, 2) and (2, 2) collect one term each.

## Understand The Problem

- A cell of `A` is `(hostel, dish, plates)`; a cell of `B` is `(dish, item, stock)`.
- A term exists only when both cells share the dish.
- A total of 0 is not printed.

> **Note:** The sizes are 10^5, but each table has at most 20000 cells.

## Coming Up With The Solution

### Example 1: one hostel, two dishes

Let hostel 1 have 3 plates of dish 1 and 2 plates of dish 2. Dish 1 uses 5 of item 4, and dish 2 uses 1 of item 4. Item 4 gets 15, then 17.

**Why this example?** Two dishes feed the same cell, so you must add, not overwrite.

### Brute force

Build the full tables and run three loops over `i`, `j` and `k`. At 10^5 per side that is 10^15 steps, and the tables do not fit in memory.

### Optimal

Only a column `k` of `A` and the row `k` of `B` can meet. Store `B` as a list of cells for each row. Then take the rows of `A` in order. For each cell `(k, v)` of the row, walk the list `k` of `B` and add `v * w` to the total of column `j`. Remember which columns you touched, sort them, print the non-zero ones and clear them. The work is the number of matching pairs, not the size of the tables.

## Writing The Solution

Read the input, call `multiply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-order-raw-item-to-run]]

The time complexity is O(p + q + P + t log t), P is the number of matching pairs and t the cells reached and the extra space is O(p + q + c).

Common mistake: listing a cell whose terms cancel to 0, or keeping totals in 32 bits.

**With sparse data, walk the data you have, not the grid it lives in.**
