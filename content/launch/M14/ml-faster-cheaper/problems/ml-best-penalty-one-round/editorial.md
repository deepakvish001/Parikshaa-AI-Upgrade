## Problem

**For every penalty find the mean squared gap when each trip is guessed by weights learnt without it, and name the best penalty.**

```text
Input       Output
1           1.000000
2 1 2       2.020000 3.411250
1.00 1.00
2.00 3.00
1.00 4.00
```

Penalty 1 leaves gaps of -0.2 and 2, so its error is 2.02. Penalty 4 shrinks the weights more and the second gap grows to 2.6, so penalty 1 is best.

## Understand The Problem

- The penalty stays the same when a trip goes outside; it does not shrink with the number of trips.
- The pull $H_{ii}$ is under 1 because the penalty is above 0, so the division is safe.
- With more columns than trips the short factorisation is still enough.

> **Note:** This is exact, not an estimate. Trips with unusual numbers pull hard, and their inside gap hides the most.

## Coming Up With The Solution

### Example 1: one trip

One trip with x = 2, y = 5 and penalty 1. Inside, w = 10/5 = 2, the guess is 4 and the gap 1. The pull is 4/5. Then 1 / (1 - 0.8) = 5, the gap when nothing was learnt and the guess is 0.

**Why this example?** The answer outside is known without any work, so the rule can be checked by hand.

### Brute force

Solve again for each trip and penalty. That is 150,000 systems of 50 equations, and each needs its table built too.

### Optimal

Let $\tilde{y}$ be `y` with $y_i$ replaced by the outside guess $g_i$. That trip then costs nothing, so all trips together give the same weights: $g_i = \hat{y}_i - H_{ii} y_i + H_{ii} g_i$. Solve for the gap: $y_i - g_i = (y_i - \hat{y}_i) / (1 - H_{ii})$. With $X = U S V^\top$ the matrix is $H = U D U^\top$, and only the small diagonal $D$ depends on the penalty. Two matrix products give all guesses and all pulls.

## Writing The Solution

Read the input, call `outside_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n p min(n, p) + m n min(n, p)) and the extra space is O(n p + n m).

Common mistake: Dividing by the mean pull. It is close when all trips look alike and wrong when one stands apart.

**Factorise once, then let each trip's own pull tell what it hides.**
