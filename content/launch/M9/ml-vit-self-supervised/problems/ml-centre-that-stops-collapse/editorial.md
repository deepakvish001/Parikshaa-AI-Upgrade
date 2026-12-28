## Problem

**Find the one centre that gives every output the same average share, then compare teacher and student across different views.**

```text
Input   Output
1       1.00000000 -1.00000000
1 2 2   0.63767514
1 1
3 0
1 0
0 0
1 0
```

With two outputs only the difference matters. The differences 3 and 1 lie evenly around 2, so the centre is (1, -1) and the loss is the mean of 0.582 and 0.693.

## Understand The Problem

- Fair on average does not mean flat: single photos stay sure of their favourite.
- The centre belongs to the teacher only.
- Student views 0 and 1 are used once, all others twice.

> **Note:** Real training uses a running mean of the teacher's numbers. That makes the mean numbers equal, not the mean shares, and the two differ when the temperature is low.

## Coming Up With The Solution

### Example 1: one greedy output

Two rows (2, 0) and (2, 0) with temperature 1. Output 0 gets 0.881. Taking off (1, -1) gives (1, 1) twice, and both get 0.5. Taking off (2, 0) gives the same shares; the rule of mean 0 picks (1, -1).

**Why this example?** It shows that only differences of the centre count, which is why the linear system needs one extra condition.

### Brute force

Raise the centre of each output by the temperature times the log of `K` times its share, again and again. This is correct and never fails, but when groups of photos hardly share outputs, every round moves almost nothing between them, and tens of thousands of rounds are needed.

### Optimal

Let `F(c)` be the mean over the rows of the temperature times the log-sum-exp, plus the mean of `c`. Its slope is `1/K` minus the average share, so the fair centre is its lowest point, and `F` is convex. Its curvature is the diagonal of average shares minus the average product of shares, over the temperature. Solve for the step, halve it until `F` falls enough, repeat. Near the end each round doubles the number of right digits.

## Writing The Solution

Read the input, call `fair_centre_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R (n K^2 + K^3) + V n K) with about 10 rounds R and the extra space is O(V n K + K^2).

Common mistake: Stopping when the centre hardly moves. With groups the slow repair moves by tiny amounts and is still far away. Look at the average shares.

**Turn a condition you want into the slope of a convex function, and its lowest point is the answer.**
