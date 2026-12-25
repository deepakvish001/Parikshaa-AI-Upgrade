## Problem

**Find the expected minutes until the book is put back.**

```text
Input   Output
4       10
1 2
2 3
2 4
0 0
0 0
50 0
20 30
```

The four equations of the four aisles can be solved by hand: the leaves are written through aisle 2, and then aisle 2 and the desk give 9 and 10.

## Understand The Problem

- `x[v]` ends the job, `y[v]` sends him to aisle 1, the rest of the time he takes a random passage.
- Every outcome costs one minute, the last one too.
- The answer is printed as a residue modulo the prime.

> **Note:** The passages form a tree, and the only long jump goes to the root. That is why one extra unknown is enough.

## Coming Up With The Solution

### Example 1: a desk with one neighbour

Take two aisles, the desk with x = 0 and y = 0, the other with x = 50 and y = 0. The equations are E1 = 1 + E2 and E2 = 1 + E1/2. Put the first into the second: E2 = 1.5 + E2/2, so E2 = 3 and E1 = 4.

**Why this example?** It shows the step of writing one aisle through its neighbour and then solving.

### Brute force

Gaussian elimination on all aisles at once costs n cubed, about 64 trillion steps for 40000 aisles.

### Optimal

Let `E[v]` be the expected time from `v`. Then `E[v] = 1 + y E[1] + (w/d) sum E[u]`, with `w` the walking chance and `d` the number of passages. Root at the desk. A leaf gives `E[v]` through its parent and `E[1]`. If every child is written as `P E[v] + Q + R E[1]`, substituting them leaves `E[v]` in the same shape, after dividing by `1 - (w/d) sum P`. At the root there is no parent and one equation in `E[1]` remains. Each step is plain elimination, so the result is exact.

## Writing The Solution

Read the input, call `libraryMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-intern-lost-book-run]]

The time complexity is O(n log P) and the extra space is O(n).

Common mistake: forgetting that a child walks back into its parent, which changes the factor in front of `E[v]`.

**On a tree, eliminate from the leaves and keep the root's value as a symbol.**
