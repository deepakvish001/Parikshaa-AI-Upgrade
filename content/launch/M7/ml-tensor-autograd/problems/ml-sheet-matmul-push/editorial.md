## Problem

**Write the matrix product of the engine so that both pages get their slopes, vectors and shared sheets included.**

```text
Input         Output
1             2 1 3
0 0           12 23 37
2 1 2         2 1 2
2 3           -1 1
2 2 3         2 2 3
1 0 2 0 1 1   2 4 -2 3 6 -3
1 3           1 3
10 20 30      1 2 -1
2 1 3
1 2 -1
```

The row `2 3` met the two rows of `b`. The seed `1 2 -1` gives -1 and 1 to `a`, and 2 and 3 times itself to the rows of `b`.

## Understand The Problem

- The bias row is stretched over all rows of the product; the ready `+` folds its slope back.
- The starting slopes `old` stay inside the answer, because a push adds.
- A 1-D page gives a result with one axis less.

> **Note:** There is no need to learn the two rules by heart. A cell of `A` in row i touches only row i of the result, once for every column. That sentence is the whole formula.

## Coming Up With The Solution

### Example 1: clay and glaze for two pots

One pot needs 2 kg of clay and 1 of glaze, so `a = [2, 1]`. Prices in two shops: `b = [[30, 40], [50, 20]]`. The bills are 110 and 100. If only the bill of shop two counts, the seed is `[0, 1]`. Then `a` gets `[40, 20]`, the prices of shop two, and `b` gets `[[0, 2], [0, 1]]`, the amounts in the column of shop two.

**Why this example?** Every slope can be read as a price or an amount, so a wrong turn is easy to see.

### Brute force

Walk over all triples of row, inner place and column and share out each product. With 255 rows, 260 inner places and 258 columns that is 17 million steps with three updates each.

### Optimal

Sort the sum by cell. For a cell of `A` it runs along a row of `S` and a row of `B`, which is `S @ B.T`. For a cell of `B` it runs along a column of `A` and one of `S`, which is `A.T @ S`. Look at a 1-D page as one row or one column first, then put the share back into the shape of the value.

## Writing The Solution

Read the input, call `matmul`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * k * p) and the extra space is O(m * k + k * p).

Common mistake: Testing with square pages only. `B @ S` and `S @ B` have the right shape there and the wrong numbers.

**Each share is the slope times the other page, turned so that the shapes fit.**
