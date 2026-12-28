## Problem

**Say whether a table can be a table of dot products; if not, which check fails, and by how much.**

```text
Input               Output
2                   valid 1.000000
2 0.001             negative -1.000000
2.000000 1.000000
1.000000 2.000000
2 0.001
1.000000 2.000000
2.000000 1.000000
```

The table with 1 on the diagonal and 2 beside it is symmetric, but its eigenvalues are 3 and -1, so no vectors can give it.

## Understand The Problem

- The check for symmetry comes first and ends the work when it fails.
- The number is the gap for `uneven`, and the smallest eigenvalue for the other two words.
- An eigenvalue a little below 0 is still accepted, down to minus `tol`.

> **Note:** Positive entries prove nothing. The rule tanh(a x·z + b) looks like a likeness, yet with a negative b it often fails this check.

## Coming Up With The Solution

### Example 1: three stations in a row

Let B be like A and like C by 0.8, while A and C share 0, with 1 on the diagonal. The eigenvalues are 1 and 1 plus or minus 0.8 · 1.414214. The smallest is 1 - 1.131371 = -0.131371, so the table is negative.

**Why this example?** Every single pair looks fine; only the three together cannot be true.

### Brute force

Turn the table with many small rotations until only the diagonal is left. In plain Python 250 stations need hundreds of millions of steps.

### Optimal

The largest entry of `|K - K.T|` is the gap. If it is small, average the table with its transpose. The routine for symmetric tables returns real eigenvalues in rising order, so the first one is the answer. Then compare it with minus `tol`.

## Writing The Solution

Read the input, call `check_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Passing `K` itself to that routine. It reads only the lower half and never complains, so it answers for another table.

**Symmetric and no eigenvalue below zero: then, and only then, vectors stand behind the table.**
