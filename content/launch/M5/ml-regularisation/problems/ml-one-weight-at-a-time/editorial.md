## Problem

**Put the weights at their best value one after another, for a given number of sweeps, and report the cost after each sweep.**

```text
Input     Output
1         2.375000000 1.125000000
2 2 1 2   4.312500000 3.890625000
2 0
2 2
4 8
0 0
```

After sweep 1 the weights are 2.75 and 0.75. In sweep 2 the first weight sees that the second now helps, and drops to 2.375. The cost falls from 4.3125 to 3.890625.

## Understand The Problem

- A weight always sees the newest values of the others.
- The error is divided by `2n`, so products and squared lengths are divided by `n`.
- A column of zeros cannot help, so any weight on it only costs money.

> **Note:** The cost never rises, because every update picks the best value of one weight. That makes the list of costs a good check of your own code.

## Coming Up With The Solution

### Example 1: two rows

Column (1, 3), y = (2, 4), price 1, start 5. The leftover is (-3, -11). The product is -36 / 2 = -18, and adding back 5 · 5 gives 7. After the price it is 6, and 6 / 5 = 1.2. The leftover changes by 3.8 times the column to (0.8, 0.4).

**Why this example?** It shows the own part being added back, without which the weight would jump to -17 / 5.

### Brute force

Work out `y - X w` again for each update. With 100 columns every update touches 100,000 numbers, and there are 200,000 updates.

### Optimal

Keep `e = y - X w`. The leftover without weight `j` is `e` plus its own column times its old weight, so the product needed is `x_j · e / n` plus the old weight times the squared length over `n`. Shrink it by the price, divide, and correct `e` with column `j` times the change. An update then costs two passes over one column.

## Writing The Solution

Read the input, call `tune_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sweeps · n d) and the extra space is O(n d).

Common mistake: Using the leftover from the start of the sweep for all weights. When columns overlap, they all fix the same error and overshoot.

**Each update repairs the leftover it has touched, so the next one starts from the truth.**
