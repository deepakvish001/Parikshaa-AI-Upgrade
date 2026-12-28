## Problem

**Repair a search that should name, for every row, the other row with the largest cosine.**

```text
Input   Output
1       1 0.96000000
3 2     0 0.96000000
3 4     0 0.80000000
4 3
0 1
```

Rows 0 and 1 are almost parallel, 0.96; the short row 2 reaches only 0.8 once both lengths are counted.

## Understand The Problem

- A cosine lies between -1 and 1 and is the same in both directions.
- The recipe itself never counts.
- A row of zeros has cosine 0 with everything.

> **Note:** Two quick checks need no right answer: the table must equal its mirror image, and its diagonal must hold 1.

## Coming Up With The Solution

### Example 1: one long and one short row

Take rows (6, 8) and (0, 2), lengths 10 and 2, product 16. The cosine is 16 / 20 = 0.8. The found table has 16 / 4 = 4 in one corner and 16 / 100 = 0.16 in the other.

**Why this example?** The two corners differ, so one glance shows that something is lost.

### Brute force

Take each pair, work out both lengths and the product, divide. That is 4 million pairs for 2,000 recipes, too slow in plain Python.

### Optimal

`X @ X.T` holds all products. Dividing by the flat array of lengths scales the columns; doing it again scales the columns again. One of the two must scale the rows, so give those lengths a second axis of size 1. The other way is to scale the rows of the data first, with the size-1 axis kept, and multiply afterwards. Then round, hide the diagonal, and `argmax` returns the first largest entry.

## Writing The Solution

Read the input, call `closest_recipe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · d) and the extra space is O(n^2).

Common mistake: Turning both divisions upright. Now the asking recipe is counted twice and long rows win.

**A square table accepts a wrong axis; check its diagonal and its symmetry.**
