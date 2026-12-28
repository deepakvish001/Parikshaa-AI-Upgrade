## Problem

**Turn known slopes for the triangle L into the slope for the table A that it came from.**

```text
Input   Output
1       6.000000000
1       0.750000000
4
3
```

`L` is 2 and the weight is 3. The square root moves at a quarter of the speed of A, so the slope is 0.75.

## Understand The Problem

- `W` counts only on and below the diagonal.
- `S` is symmetric, and mirror cells share one effect.
- `L` is made once.

> **Note:** A free test: put the cells of L into `W`. The sum of the squares of L is the diagonal sum of A, so S must come out as 0.5 on the diagonal and 0 elsewhere.

## Coming Up With The Solution

### Example 1: the plain table of size 2

Take A with 1 on the diagonal and 0 elsewhere, W = [[2, 0], [6, 4]]. L is the same as A. The middle table is W with a halved diagonal: [[1, 0], [6, 2]]. The solves change nothing. Averaging gives [[1, 3], [3, 2]].

**Why this example?** Here the two solves disappear and only the halving and the averaging are left to see.

### Brute force

Nudge each of the 20100 pairs and follow the speeds through the splitting. Each costs almost three million steps, so the total passes fifty billion.

### Optimal

From $D = K L^\top + L K^\top$ follows $L^{-1} D L^{-\top} = L^{-1}K + (L^{-1}K)^\top$, so $L^{-1}K$ is the lower half with half the diagonal. Then $\sum W_{ij} K_{ij}$ is the sum of the cells of $L^\top W$ times those of that half. Moving everything off $D$ leaves $S = L^{-\top} P L^{-1}$, where $P$ is the lower half of $L^\top W$ with half the diagonal. Average it with its mirror.

## Writing The Solution

Read the input, call `value_and_slope`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Keeping the diagonal whole. A diagonal cell of the symmetric table is counted by the triangle and by its mirror, so each owns half.

**Write the forward move as a chain, then walk the chain backwards with transposes.**
