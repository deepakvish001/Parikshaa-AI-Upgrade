## Problem

**Train with fast and slow weights, and work out how much one cycle shrinks the error on a simple curve.**

```text
Input               Output
1                   0.12500000 0.01757812
2 1 1 5 2 1 blend   0.18750000
0.5 0.5 0.5         -0.03125000
1 0                 0.43750000
1 0                 0.55901699
1
1
```

The two cycles bring the slow weight from 1 to 0.5 and then to 0.1875; the fifth step moves only the fast weight, to -0.03125.

## Understand The Problem

- The gradient is always taken at the fast weights, the reported loss at the slow ones.
- In `blend` the stored value is the momentum after the last sync, already blended.
- Steps left over at the end change $\theta$ and $v$ but not $\phi$.

> **Note:** A rate below 1 means the error shrinks each cycle. Compare two settings by the rate to the power $1/k$, since cycles differ in length.

## Coming Up With The Solution

### Example 1: one weight, no momentum

With $h = 1$, $\eta = 0.5$, $k = 2$, $a = 0.5$ and $\beta = 0$, two steps multiply the weight by 0.25. The sync keeps half of the old one: 0.5 + 0.5 * 0.25 = 0.625.

**Why this example?** Without momentum the cycle is a single number, so the role of `a` is easy to see.

### Brute force

Push the states (1, 0) and (0, 1) through $k$ steps with a loop, for each curvature. It works, and it is also a good check of the matrix.

### Optimal

Keep $\phi$, $\theta$, $v$ and $u$. A step is two products with the batch. For the rate, one fast step sends $(\theta, v)$ to $((1 - \eta h)\theta - \eta \beta v, h \theta + \beta v)$. Raise this matrix to the power $k$, for all curvatures in one call. The sync mixes the first row with the old $\phi$; the version decides the second row. Then take eigenvalues.

## Writing The Solution

Read the input, call `train, cycle_rate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T b m + (T / k) n m + c log k) and the extra space is O(n m + c).

Common mistake: Writing the matrix for $\theta$ with the old $v$. The weight uses the new momentum, so $h$ and $\beta$ both enter the first row times $-\eta$.

**A linear optimiser on a quadratic is a matrix, and its eigenvalues tell its speed.**
