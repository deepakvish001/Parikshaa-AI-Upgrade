## Problem

**Count the connected sets of free cells on a very long and narrow strip.**

```text
Input   Output
4 2 2   24
..
#.
```

The free cells form a chain down the right column with two extra cells on the left. Counting by the lowest cell in the right column gives 2, 3, 8 and 9, and the two extra cells alone give 2. That is 24.

## Understand The Problem

- `n` can be 10^18, but `m` is at most 5 and the rocks repeat.
- A plot may start and end at any row.
- The last copy of the pattern can be cut off.

> **Note:** Two parts that are separate now may meet in a later row.

## Coming Up With The Solution

### Example 1: three columns, a full row under two legs

Let the first row be `.#.` and the second row be `...`. Choose both cells of the first row. They are two parts, so the state is 1, 0, 2. If the next row takes all three cells, both parts join and the state is 1, 1, 1. If it takes only the left and the middle cell, the right part is lost, and this is not a plot.

**Why this example?** The chosen cells are the same in both cases. The labels make the difference.

### Brute force

Try every set of cells. Even row by row, 10^18 steps are too many.

### Optimal

A state has a label for each cell of the last row: 0 for not chosen, equal labels for joined cells. Add the states "not started" and "finished". There are only 52 states for 5 columns. Each pattern row gives a matrix that says how states change. Multiply the matrices of one copy in order, raise the result to the power `n div p`, and then use the first `n mod p` rows.

## Writing The Solution

Read the input, call `plotCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cardamom-terraces-one-connecte-run]]

The time complexity is O(S^3 · (p + log n)), S = 52 is the number of states for m = 5 and the extra space is O(S^2).

Common mistake: storing only the chosen cells. Then two parts that never meet are counted as one plot.

**Few border states and a repeating land mean a matrix power.**
