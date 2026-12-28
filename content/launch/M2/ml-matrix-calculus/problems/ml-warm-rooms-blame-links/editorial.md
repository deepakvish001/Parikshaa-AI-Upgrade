## Problem

**Find how a weighted sum of temperatures changes with every leak and every heater.**

```text
Input   Output
1       15.000000000
1 1     -7.500000000
2       2.500000000
6
5
```

`J = 5 * 6 / 2 = 15`. One more unit of heat adds 5 / 2. One more unit of leak changes J by -30 / 4 = -7.5.

## Understand The Problem

- Row $k$ of `B` and row $k$ of `C` belong to the same day.
- All days share one table, so its slopes add up over the days.
- `GB` keeps the days apart.

> **Note:** The number $z_i$ has a meaning: it is what one more unit of heat from heater $i$ is worth.

## Coming Up With The Solution

### Example 1: two rooms in a line

Take A = [[2, 0], [1, 1]], b = (2, 3), c = (0, 1). Then x = (1, 2). The transposed system gives z = (-0.5, 1). The slope for cell (2, 1) is -(1 * 1) = -1, and for cell (1, 1) it is 0.5 * 1 = 0.5.

**Why this example?** Room 2 alone counts, and still the cell of room 1 has a slope, because the heat of room 1 reaches room 2.

### Brute force

Change one cell, solve the building again and weigh the move. With 180 rooms that is over 32000 solves for each day.

### Optimal

A change $D$ of the table moves the temperatures by $-A^{-1} D x$, so J moves by $-c^\top A^{-1} D x$. Read this from the left: $z = A^{-\top} c$ is the same for every $D$. One solve with the transposed table gives it, and J moves by $-z^\top D x$. The cell $(i, j)$ gets $-z_i x_j$. Add these products over the days with one matrix product.

## Writing The Solution

Read the input, call `score_and_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + m n^2) and the extra space is O(n^2 + m n).

Common mistake: Solving with A instead of its transpose on the way back. It looks right on every symmetric table.

**One solve forward for the answer, one solve back for the blame.**
