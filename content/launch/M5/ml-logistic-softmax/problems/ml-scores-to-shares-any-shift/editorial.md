## Problem

**Turn each row of scores into shares that add up to 1, and find the one number that makes the row's powers add up to 1.**

```text
Input               Output
1                   0.090030573 0.244728471 0.665240956 -3.407605964
2 3                 0.333333333 0.333333333 0.333333333 -1.098612289
1.000 2.000 3.000
0.000 0.000 0.000
```

In row 1 kind 3 gets 20.085537 / 30.192875 = 0.665241. The logarithm of 30.192875 is 3.407606, so the shift is -3.407606.

## Understand The Problem

- Each row stands alone: one buyer's scores say nothing about another's.
- The order of the shares is the order of the scores.
- Only differences between scores matter, so the scores 0, 1 and 1000, 1001 give the same shares.

> **Note:** Shares can round to 0 in the output when a score is far below the best one. The shift never has this problem, it is about minus the largest score.

## Coming Up With The Solution

### Example 1: two far scores

Take the scores 1000 and 1001. Take off 1001: they become -1 and 0. The powers are 0.367879 and 1, together 1.367879. The shares are 0.268941 and 0.731059. The shift is -(1001 + 0.313262) = -1001.313262.

**Why this example?** $e^{1000}$ does not fit in a float, yet nothing in the answer is large except the shift, and that is a plain sum.

### Brute force

Each share is one over the sum of $e^{s_i - s_j}$ over all kinds. That is safe with a check for large differences, but costs $k$ steps for every share, $k^2$ for a row.

### Optimal

Let $m$ be the row's largest score. The powers $e^{s_j - m}$ are at most 1, and one of them is exactly 1, so their sum $S$ is between 1 and $k$. Divide by $S$ for the shares. The full sum of the row is $e^{m} S$, so its logarithm is $m + \log(S)$ and the shift is minus that. With `keepdims=True` the row's largest score and sum stay columns of shape `(n, 1)` and fit every row.

## Writing The Solution

Read the input, call `row_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n k).

Common mistake: Taking the largest score of the whole table. It stops the overflow, but a buyer whose scores all lie 1000 lower gets 0 / 0.

**Softmax sees only differences, so move each row to where the numbers are small.**
