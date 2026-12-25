## Problem

**Which branch is cheapest for every list, and what does it cost there?**

```text
Input   Output
1       1 2
2 2 2   3 4
1 0
0 1
3 9
9 4
```

The bills are `3 9` for the first customer and `9 4` for the second. The smallest in each row is in branch `1` and branch `2`.

## Understand The Problem

- Rows of `qty` are customers; columns of `price` are branches.
- The items are the shared size: columns of `qty`, rows of `price`.

> **Note:** `argmin` returns the first smallest position, which is the tie rule asked for.

## Coming Up With The Solution

### Example 1: two items, two branches

A list takes `2` of item A and `3` of item B. Branch 1 sells them at `10` and `4`, branch 2 at `7` and `6`. The bills are `2*10 + 3*4 = 32` and `2*7 + 3*6 = 32`. Both are equal, so the answer is branch `1` with bill `32`.

**Why this example?** it shows one cell of the product and the tie.

### Brute force

Three loops: customer, branch, item. At these sizes it is at most 8000 multiplications per case, but in Python each one is slow.

### Optimal

The bill of customer `i` at branch `k` is the sum over `j` of `qty[i][j] * price[j][k]`. That is exactly entry `(i, k)` of the matrix product, so `qty @ price` (or `np.dot`) builds the whole `(c, s)` table. `argmin(axis=1)` walks along the branches of each row; add `1` because branches are numbered from one. `min(axis=1)` gives the bill. Do not use `*`, which multiplies item by item and does not add.

## Writing The Solution

Read the input, call `cheapest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c * p * s) and the extra space is O(c * s).

Common mistake: taking the minimum along `axis=0`, which picks the cheapest customer for each branch.

**When two tables share one size and you need sums of products, use `@`.**
