## Problem

**Squeeze every order, then measure the new ones from the middle and the width of the old ones.**

```text
Input    Output
1        1.000000 0.000000
5 2 2    -1.500000 0.693147
3 5
0 5
1023 5
7 5
1 5
15 5
-1 11
```

The first column squeezes to 0, 1, 2, 3 and 10 times log 2. Its middle is 2 and its width 2, so 15 (4 times log 2) lands on 1.

## Understand The Problem

- Rows are orders and columns are items, so each column has its own middle and width.
- Negative sacks are real data and keep their sign.
- A width of 0 becomes 1, so no cell is divided by zero.

> **Note:** The mean and the standard deviation would both be dragged by one wedding order. The middle and the quarters hardly notice it.

## Coming Up With The Solution

### Example 1: a tea stall's orders

Old orders 0, 3 and 15 squeeze to 0, 2 and 4 times log 2. The quarters are 1 and 3, the middle is 2, the width 2. A new order of 255 is 8, so z is (8 - 2) / 2 = 3.

**Why this example?** The log cancels, so you can check every number without a calculator.

### Brute force

Take one column at a time in a loop, sort it and treat each cell alone. The result is right, but every cell costs a step of Python.

### Optimal

The sign times `np.log1p` of the size squeezes a whole table in one line. `np.quantile` with `axis=0` gives three rows of length `d` for the old table. They line up with the columns of the new table, so one subtraction and one division finish the work. Widths of 0 are replaced first.

## Writing The Solution

Read the input, call `calm_orders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d · (n log n + m)) and the extra space is O((n + m) · d).

Common mistake: Finding the quantiles on the raw sacks and squeezing them later. When a quantile falls between two numbers, the point halfway in sacks is not halfway after the log.

**Squeeze first, learn the middle and the width from old rows, and only then touch the new ones.**
