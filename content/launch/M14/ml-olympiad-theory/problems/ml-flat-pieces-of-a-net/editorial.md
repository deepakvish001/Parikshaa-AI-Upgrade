## Problem

**Count exactly the bend lines, the corners and the flat pieces of a small ReLU net on the plane.**

```text
Input      Output
2          3 3 7
3          3 1 6
1 0 0 1
0 1 0 1
1 1 -1 2
3
1 0 0 1
0 1 0 1
1 1 0 2
```

Three lines in three corners give 1 + 3 + 3 = 7 pieces. Through one corner it is 1 + 3 + 2 = 6.

## Understand The Problem

- A row (0, 0) makes a constant, never a bend.
- Rows that are multiples of each other, also negative ones, have the same line.
- Every bend line runs on without end; it does not stop at a corner.

> **Note:** The count tells how rich the net can be. With `n` units in general position it is $1 + n + n(n-1)/2$, the most that one layer can do in the plane.

## Coming Up With The Solution

### Example 1: a line that is there and gone

Units 2 max(0, x), max(0, -2x) and max(0, y). The first two bend on x = 0 with strengths 2 and 2, together 4, so two lines and 4 pieces. With output weight -1 for the second the strengths are 2 and -2. The sum is 0: the two make 2x, a flat formula, and only 2 pieces stay.

**Why this example?** It separates a unit being awake from the net bending.

### Brute force

Step to both sides of each line, then test sample points in all strips. That is about n^4 work.

### Optimal

Crossing the line of one unit changes the gradient by $c$ times its row, taken towards the awake side; seen from either side, the bend is $c \cdot \|row\|$. So units on one line add up, and in whole numbers their greatest common divisors do the same job. For the pieces, add lines one by one: a line cut at $q$ points has $q + 1$ parts, and each part splits one piece in two. A corner with `m` lines is therefore counted `m - 1` times.

## Writing The Solution

Read the input, call `flat_pieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 log n) and the extra space is O(n^2).

Common mistake: Comparing corners as decimals. Different corners here can be closer than 0.00001.

**Merge first, cancel second, count last, and stay in whole numbers all the way.**
