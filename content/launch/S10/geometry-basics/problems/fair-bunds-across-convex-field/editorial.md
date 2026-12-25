## Problem

**Count the diagonals of a convex field for which both parts have twice the area at least m.**

```text
Input   Output
4 16    2
0 0
4 0
4 4
0 4
```

Twice the area of the square is 32. A diagonal gives 16 and 16, which reaches m = 16. So both diagonals count.

## Understand The Problem

- Neighbouring stones give a side, not a bund.
- `m` is compared with twice the area, so no halves appear.
- The stones may come clockwise or anticlockwise.

> **Note:** The smaller part decides, but checking both sides is the same as `m ≤ part ≤ whole - m`.

## Coming Up With The Solution

### Example 1: a convex pentagon from one stone

Suppose twice the area is 30 and the parts seen from stone 1 are 8 for the diagonal to stone 3 and 21 for the diagonal to stone 4. With m = 9, the part must be between 9 and 21. Only the diagonal to stone 4 is fair.

**Why this example?** It shows both limits at work: one part is too small and one just fits.

### Brute force

For every pair, compute both areas again with the shoelace sum. With 30000 stones there are about 450 million pairs, and each sum is long.

### Optimal

Walk anticlockwise (reverse if the total is negative). Sum the triangles from stone 1 to get prefix values. The part from stone i to stone j is `pre[j] - pre[i] + cross(Pj - P1, Pi - P1)`. In a convex polygon this grows with j and shrinks when i moves forward. So the first j with part at least `m` and the first j with part above `whole - m` only move forward. Everything between them is fair.

## Writing The Solution

Read the input, call `countBunds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-bunds-across-convex-field-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using doubles. Twice the area reaches 8 times 10^18, and a double cannot see a difference of 1 there.

**Monotone parts plus prefix areas turn all diagonals into two pointers.**
