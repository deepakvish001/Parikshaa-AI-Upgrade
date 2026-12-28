## Problem

**For every plan find what one shed must hold, how many rows still fit, and which plan trains on the most rows at once.**

```text
Input               Output
1                   2880 112 1
1 4 8 10 2 3000 3   1536 72 20
1 1 0               1800 112 10
2 1 0               2
1 2 1
```

Uncut, the shed holds 180 numbers at 16 bytes, 2880 of its 3000 bytes, so one row of 112 fits. Cutting the model in two leaves room for 20 rows.

## Understand The Problem

- The lines of `d` numbers never get smaller, so cutting in two does not halve the bill.
- Both roundings go up: a shed needs room for the largest part.
- The best plan counts the rows of all `g` groups, but a cut over `k` sheds still trains on the same rows.

> **Note:** Adam is three quarters of the bill before any row comes in. That is why sharing starts with it.

## Coming Up With The Solution

### Example 1: a tiny plan

Take P = 100, g = 4, z = 2, cap = 1000 and 90 bytes a row. A share is 25 numbers. Weights 200, gradients 50, Adam 300: 550 bytes. The other 450 bytes hold exactly 5 rows, 20 in all groups.

**Why this example?** It shows that each kind of memory chooses its own count, 100 or 25.

### Brute force

Go through every table of every layer for each plan. With 200 layers and 20,000 plans that is 24 million small steps in plain Python.

### Optimal

All layers are alike, so $P$ is a short formula: word table, plus `L` times one layer's share, plus the uncut lines. Let `k`, `g` and `z` be whole columns. `np.where` picks $P$ or the share for each kind of memory. Subtract the bill from `cap`, stop at 0, and divide by the bytes of a row. Sort by rows in all groups, then by sheds; a stable sort keeps the earlier plan.

## Writing The Solution

Read the input, call `shed_bills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: Counting only Adam's two averages. With 2-byte weights it also needs an exact copy, or small steps would be lost in rounding.

**Ask of every number who keeps it, how often, and in how many bytes.**
