## Problem

**Say how much the forest's mean squared error grows when one column is mixed among the farms and the others stay.**

```text
Input         Output
1             50.00000000 0.00000000
4 2 1 1
2 7
4 1
6 3
9 8
10 10 20 20
2 1 0 3
3
0 -1 -1
5 0 0
1 -1 -1
2 -1 -1
0 10 20
```

Column 0 decides everything, so two mixed rows cost 100 each and the mean is 50; column 1 is never used, so mixing it costs nothing.

## Understand The Problem

- Row `i` takes its value from row `perms[r][i]`, not the other way round.
- The error is of the forest's mean prediction, not the mean of the trees' own errors.
- A worth below 0 means the mixed column did better by luck; it is a real answer.

> **Note:** Two columns that say the same thing can both look worthless, because the forest still reads the second one while the first is mixed.

## Coming Up With The Solution

### Example 1: three farms, one column

Rain is 1, 5, 9 and one tree says 10 up to rain 4, else 30. The yields are 10, 30, 30, so the clean error is 0. With the order 2, 0, 1 the farms read 9, 1, 5: guesses 30, 10, 30. Two are wrong by 20, so the error is 800/3, and that is the worth.

**Why this example?** The order is a circle of three and not a swap, so reading it backwards would give other values.

### Brute force

Build each mixed row and walk it through each tree alone. For 3000 rows, 8 columns, 5 orders and 15 trees that is about 13 million steps down the trees.

### Optimal

The clean error is needed once. Keep one copy of the table. For a column and an order, `X[order, j]` is the mixed column; write it into the copy and predict all rows together. After the last order put the clean column back. Add the rises and divide by the number of orders.

## Writing The Solution

Read the input, call `column_worth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d · R · B · n · depth) and the extra space is O(n · d).

Common mistake: Forgetting to put a column back. Then every later column also carries the damage of the earlier ones.

**Break one thing at a time, and the rise in error is that thing's worth.**
