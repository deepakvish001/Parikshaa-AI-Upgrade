## Problem

**Share the fall in variance made by all splits among the columns, tree by tree, and take the mean.**

```text
Input          Output
1              0.66666667 0.33333333
4 2 1
1 1
1 9
9 5
9 9
0 6 10 50
2 1 1 0
5
0 1 -1 -1 -1
5 5 0 0 0
1 3 -1 -1 -1
2 4 -1 -1 -1
```

The root takes away 12 of the variance 18 with column 0, and the second cut takes away the last 6 with column 1.

## Understand The Problem

- A row drawn three times has weight 3, and a row not drawn has weight 0.
- The share $W_v / W_{\text{root}}$ makes a cut near the root worth more than the same cut on a few rows.
- Each tree has one voice: its sums are divided before the mean.

> **Note:** These numbers come only from training rows. A column with many different values gets many chances to cut, so it can collect credit by luck.

## Coming Up With The Solution

### Example 1: one small tree

Bills 2, 2, 6 with the draw 1, 2, 1 give the four rows 2, 2, 2, 6: mean 3, variance 3. A cut puts the 6 alone, both sides have variance 0, so the fall is 3. It is the only cut, so its column gets 3/3 = 1. With a second tree that is a single leaf, the credit would be 1/2.

**Why this example?** It shows the repeats inside the variance and a tree that gives nothing but is still counted.

### Brute force

Write out the drawn rows and split lists node by node, with a variance from scratch at each. That is about n times depth steps a tree in slow Python, and long lists are copied at every level.

### Optimal

Move all rows one level at a time and add each count to the node where the row stands, with a grouped sum. That gives the size $W$ and the sum of bills $S$ of every node in any numbering. Because $W \cdot \text{Var}$ is the sum of squares minus $S^2 / W$, the squares cancel in a split, and the fall is $(S_l^2/W_l + S_r^2/W_r - S_v^2/W_v) / W_{\text{root}}$. Add the falls by column, divide by the total, and take the mean.

## Writing The Solution

Read the input, call `cut_credit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B · (n · depth + m)) and the extra space is O(n + m).

Common mistake: Counting each row once. The tree never saw the rows with count 0, so they must not change any variance.

**Credit is how much disorder a cut removed, for as many rows as it really had.**
