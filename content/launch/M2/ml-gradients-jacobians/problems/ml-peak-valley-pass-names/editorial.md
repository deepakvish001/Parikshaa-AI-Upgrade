## Problem

**Name each point from its slopes and from the signs of the eigenvalues of its averaged Hessian.**

```text
Input   Output
1       valley 1.000000 3.000000
3 2     pass -2.000000 4.000000
0 0     moving -3.000000 -1.000000
2 1
1 2
0 0
1 4
2 1
0.5 0
-1 0
0 -3
```

The second table looks like a valley on its diagonal, but its average (1, 3; 3, 1) has eigenvalues -2 and 4, so the land falls along one diagonal line.

## Understand The Problem

- A point with a slope is `moving`, whatever its bends are.
- The average with the transpose comes first.
- `flat` does not mean level land; it means the second derivatives cannot tell.

> **Note:** In high dimensions most points with zero gradient are passes, because all signs must agree for the other two.

## Coming Up With The Solution

### Example 1: three directions with bends 3, -1 and -2

The determinant is 6, positive, and the first corner is 3, positive. The rule for two directions would say valley. The smallest eigenvalue is -2 and the largest 3: it is a pass.

**Why this example?** Two minus signs cancel in the determinant, and that hides both of them.

### Brute force

Turn each table by hand-made rotations until only the diagonal is left. It is right but very slow for thousands of tables.

### Optimal

Along an eigenvector the land bends by exactly its eigenvalue, and every other direction is a mix of these bends. So the smallest and the largest decide everything. Average the whole stack with its transpose, ask for sorted eigenvalues once, and pick the words with array rules in the given order.

## Writing The Solution

Read the input, call `name_points`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k·d³) and the extra space is O(k·d²).

Common mistake: Reading the signs from the diagonal. It looks along the axes only, and a pass may lie between them.

**Two eigenvalues are enough: the lowest and the highest.**
