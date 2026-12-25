## Problem

**Answer many questions about the number of walks between two gardens whose length lies in a window.**

```text
Input     Output
2 2       4
0 1       2
1 1
1 2 1 3
1 1 0 2
```

From garden 1 the counts to garden 2 are 1, 1 and 2 for lengths 1, 2 and 3.

## Understand The Problem

- The graph is the same for all questions, only the gardens and the window change.
- `hi` can be 10^18.
- A window is the difference of two counts: lengths below `hi + 1` minus lengths below `lo`.

> **Note:** A lane count `ways[i][j]` is used directly as a matrix entry.

## Coming Up With The Solution

### Example 1: one garden with three lanes

With 3 lanes the strolls of 0, 1, 2 minutes number 1, 3, 9. The window 1 to 2 gives 12, which is 13 minus 1.

**Why this example?** It shows the difference of two sums.

### Brute force

Move a row of counts one minute at a time and add while inside the window. Its cost grows with `hi`, so it is impossible.

### Optimal

Call `F(N)` the number of strolls shorter than `N` minutes. Let `P(j)` be the matrix for `2^j` minutes and `S(j)` the sum of all matrices for 0 to `2^j - 1` minutes. They double: `S(j+1) = S(j) + S(j)·P(j)`. Prepare 60 levels once. For one question, start with the row of garden `s`. For each 1 bit of `N`, add the row times column `t` of `S(j)`, then multiply the row by `P(j)`. A row times a matrix costs `k²`, not `k³`.

## Writing The Solution

Read the input, call `windowWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-strolls-inside-time-win-run]]

The time complexity is O(k³ · 60 + q · k² · 60) and the extra space is O(k² · 60).

Common mistake: raising a new matrix for every question, which costs `k³` each time.

**Prepare the powers once, then push only a row through them.**
