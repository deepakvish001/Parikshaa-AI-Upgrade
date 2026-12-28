## Problem

**Find the directions of most spread in the hidden space of the kernel, then give each new leaf its coordinates there.**

```text
Input       Output
1           0.63212056
2 3 1 1 1   0.56219239
0.0000      -0.56219239
1.0000      0.32873999
0.0000
1.0000
0.2500
```

With two old leaves there is one direction, from one leaf to the other. The spread is 0.632121, shared equally, so each old leaf sits 0.562192 from the middle.

## Understand The Problem

- The mean belongs to the old leaves only; new leaves never change it.
- The spread is a sum of squares, so it is the eigenvalue itself.
- The sign is fixed by the first old leaf.

> **Note:** A leaf far from everything has a kernel row of zeros, but its place on the map is not zero.

## Coming Up With The Solution

### Example 1: two groups of leaves

Take old leaves with kernel 0.5 between them. The centred matrix is 0.25 on the diagonal and -0.25 off it. Its eigenvector is (1, -1) over the root of 2 and the eigenvalue is 0.5. The first leaf lands at the root of 0.25, which is 0.5.

**Why this example?** It is small enough to check that the coordinates squared, 0.25 and 0.25, add to the spread 0.5.

### Brute force

Work out the four means again for every pair and turn the matrix by hand, pair by pair. For 400 leaves in plain Python that is far too slow.

### Optimal

Expand the product of two centred features: k minus the mean of each side plus the grand mean. That centres the old matrix. A direction is a mix of the centred old leaves with eigenvector weights, and its squared length is the eigenvalue, so divide by its root. For new leaves the row gets the same treatment, with the old column means and the old grand mean.

## Writing The Solution

Read the input, call `map_leaves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3 + m n (d + k)) and the extra space is O(n^2 + m n).

Common mistake: Centring the new rows with their own means. Then the place of a leaf depends on which leaves came with it.

**The map is made once from the old leaves; a new leaf only reads it.**
