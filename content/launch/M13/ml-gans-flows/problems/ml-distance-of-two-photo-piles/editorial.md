## Problem

**Compare two piles of number rows by the distance of their means and by how differently they spread.**

```text
Input   Output
1       16.000000 2.000000 18.000000
2 2 1
0
2
3
7
```

The means are 4 apart, which gives 16. The spreads 2 and 8 with middle term 4 give 2, so the sum is 18.

## Understand The Problem

- Both covariances use `ddof = 1`.
- The spread part is 0 when the two covariances are equal.
- A covariance may have zero eigenvalues; that is allowed.

> **Note:** The spread part looks at directions too. Two piles with the same variances but another tilt are not the same.

## Coming Up With The Solution

### Example 1: two tilted sticks

Let pile 1 have variance 9 along the x direction and pile 2 have variance 4 along the y direction, and nothing else. The product of the covariances is 0, so the spread part is 9 + 4 = 13. If pile 2 lies along x instead, the root is 6 and the spread part is 13 - 12 = 1.

**Why this example?** The same two sizes give 13 or 1, so only the direction made the difference.

### Brute force

The root's trace is also the sum of the singular values of the table of products between the centred photos. That table has a row for each photo of one pile and a column for each of the other, so it is huge for thousands of photos.

### Optimal

Work with d by d matrices. Take the eigenvectors of the first covariance and build its symmetric root Q. The matrix Q C2 Q is symmetric and has the same eigenvalues as C1 C2. Lift tiny negative values to 0, add their square roots, and put that sum into the formula.

The code below finds the same roots without squaring them first. QR turns the centred rows of each pile, divided by the root of the count minus 1, into a small table R with R^T R = C. The singular values of R1 R2^T are exactly the roots of the eigenvalues of C1 C2, so an eigenvalue of 0 stays 0 to the last digits. Both ways are accepted.

## Writing The Solution

Read the input, call `pile_distance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) d^2 + d^3) and the extra space is O((n + m) d).

Common mistake: Multiplying the two separate roots. Its trace is right only when both covariances share their directions.

**The product is not symmetric, but the roots of its eigenvalues come from a symmetric matrix or from singular values.**
