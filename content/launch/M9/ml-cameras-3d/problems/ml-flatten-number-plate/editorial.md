## Problem

**Find the 3 × 3 matrix that flattens a slanted plate from clicked matches, and map more points with it.**

```text
Input            Output
1                0.004060127 -0.000000000 -0.406012705
4 3              -0.001015032 0.010150318 -0.913528586
100 100 0 0      -0.000040601 0.000000000 0.022330699
400 130 200 0    1 100.000000 25.000000
400 160 200 50   0 0.000000 0.000000
100 190 0 50     1 50.000000 25.000000
325 145
700 145
250 145
```

The crossing of the diagonals (325, 145) goes to the plate's middle (100, 25), and (700, 145) lies beyond the vanishing line.

## Understand The Problem

- `H` and any multiple of it map points alike, so size and sign are fixed by rule.
- Four matches are fitted exactly; more are a compromise.
- The sign of c tells on which side of the vanishing line a point lies.

> **Note:** The sum in rule 2 is not the distance on the plate: each miss is multiplied by its c. That keeps the problem linear.

## Coming Up With The Solution

### Example 1: one match, (2, 1) to (3, 5)

The first bracket is 3c - a. With c = 2g₇ + g₈ + g₉ and a = 2g₁ + g₂ + g₃ its row is (-2, -1, -1, 0, 0, 0, 6, 3, 3). The second is 5c - b, with the row (0, 0, 0, -2, -1, -1, 10, 5, 5).

**Why this example?** It shows that the nine unknowns appear only in plain sums, though the map itself divides.

### Brute force

Trying matrices with a general optimiser is slow and may stop in a wrong place. The brute here still uses the rows, but finds the vector by turning a 9 × 9 table by hand.

### Optimal

Rescale both sides so that all columns have a similar size. Stack two rows for each match and take the eigenvector of $A^\top A$ with the smallest eigenvalue. Multiply the inverse of one rescaling, G, and the other rescaling. Divide by the size, fix the sign at the first point, then map the asked points and hide those with negative c.

## Writing The Solution

Read the input, call `flatten_plate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Using the short SVD with four matches. It has 8 rows, and the vector that gives 0 is the ninth.

**Multiply the division away, and a homography becomes a smallest-vector problem.**
