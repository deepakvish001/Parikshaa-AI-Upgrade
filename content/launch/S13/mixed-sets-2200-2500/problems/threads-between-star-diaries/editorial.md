## Problem

**Count the ways to choose `n - 1` threads that hold all diaries together.**

```text
Input   Output
5 2     9
1 0
1 0
1 1
0 1
0 1
```

Star 1 can join diaries 1, 2 and 3, and star 2 can join diaries 3, 4 and 5. Each group of three needs two of its three threads, which gives 3 ways, so 3 · 3 = 9.

## Understand The Problem

- Diaries `i` and `j` can be joined by `x_i1·x_j1 + ... + x_iK·x_jK` different threads.
- With `n - 1` threads that hold `n` diaries together there is no ring, so we count spanning trees with repeated lines.
- An empty diary makes the answer 0, except when it is the only one.

> **Note:** Threads inside one diary do not exist, and they could not help anyway.

## Coming Up With The Solution

### Example 1: one star

Take three diaries with 1, 2 and 3 pages of the same star. Between them there are 2, 3 and 6 threads. A tree uses two of the three pairs: 2·3 + 2·6 + 3·6 = 36 ways.

**Why this example?** It is small enough to check by hand.

### Brute force

The matrix-tree theorem gives a determinant with 40000 rows. That needs 1.6 billion entries and far more steps.

### Optimal

Let `X` be the table of pages and `S` the sum of its rows. The matrix of the theorem is `D - X·X^T` with `D_i = x_i · S`; the pages of diary `i` itself cancel out. Delete the last row and column. For such a matrix, `det(D - X·X^T) = det(D) · det(I - X^T·D^(-1)·X)`, and the second determinant has only `K` rows. So multiply all `D_i`, collect `x_i · x_i^T / D_i` in a small table, and take its determinant by elimination modulo the prime. Every `D_i` is below the prime, so it has an inverse unless it is 0, and then the diary is empty.

## Writing The Solution

Read the input, call `bindings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:threads-between-star-diaries-run]]

The time complexity is O(n·K^2 + K^3) and the extra space is O(n·K).

Common mistake: taking the last diary out of `S` as well. Its threads still count in `D_i`.

**A huge determinant with a low-rank part shrinks to a small one.**
