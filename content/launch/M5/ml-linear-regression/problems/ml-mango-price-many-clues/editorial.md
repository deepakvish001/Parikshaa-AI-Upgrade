## Problem

**Find the base price and the weight of each clue with the least total of squared misses, then price new crates.**

```text
Input    Output
1        10.000000000 3.000000000 -2.000000000
4 2 2    10.000000000 12.000000000
0 0 10
1 0 13
0 1 8
1 1 11
2 3
0 -1
```

The first crate has both clues 0 and costs 10, so the base is 10. The first clue adds 3 and the second takes 2 away. All prices are met, so nothing can be better.

## Understand The Problem

- `theta` starts with the base price, then the weights in the order of the clues.
- The new crates have no price; you guess it with the same `theta`.
- The table may have many more rows than columns, so no exact fit is expected.

> **Note:** If the misses did not balance against some column, a small change of that column's weight would still lower the total. So balance on every column marks the best point.

## Coming Up With The Solution

### Example 1: three crates

One clue with values 0, 1, 2 and prices 1, 2, 6. The square table is 3, 3 in the first row and 3, 5 in the second. The list on the other side is 9 and 14. Solving gives base 0.5 and weight 2.5. The misses are 0.5, -1, 0.5: their sum is 0, and 0 · 0.5 - 1 + 2 · 0.5 = 0.

**Why this example?** Both balance checks fit on one line.

### Brute force

Write the equations with loops over the rows and solve them by removing one unknown at a time. It is right and needs no library.

### Optimal

Matrix products build the small square table and the list in two short steps. Solve the system once. The large number of rows matters only in the products; the system itself has `d + 1` unknowns.

## Writing The Solution

Read the input, call `price_from_clues`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3) and the extra space is O(n d).

Common mistake: Fitting each clue alone. When sweet mangoes are also heavy, both clues then take credit for the same rupees.

**Ones in front, balance every column, solve one small system.**
