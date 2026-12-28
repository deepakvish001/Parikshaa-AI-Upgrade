## Problem

**Repair a mixture fit whose score, against the theory, sometimes falls from one round to the next.**

```text
Input        Output
1            -17.896686 -14.124097
4 1 1 4.00   1.000000 2.000000 1.000000 4.000000 0.000000 1.000000
0.00 0.00
4.00 0.00
0.00 2.00
4.00 2.00
0.00 0.00
```

One group makes all shares 1, so the score can be checked by hand; the given program already gets the first value wrong, because the spread 4 is not 1.

## Understand The Problem

- The history has one value more than there are refits: the first belongs to the start.
- The final groups are those the last value of the history was worked out from.
- A rising score alone proves nothing; a falling one proves a bug.

> **Note:** The rule holds because the refit is the best answer for the present shares, and the shares are exact for the present density. A wrong density breaks both halves of that argument.

## Coming Up With The Solution

### Example 1: a tilted covariance

Let the covariance be 4, 2, 2, 5, with determinant 16. Its lower triangle has the rows (2, 0) and (1, 2). The logs of the diagonal add up to 2 · log 2 = 1.386294, which is already half of log 16. For the gap (2, 1), solving with the triangle gives (1, 0) and distance 1. The formula with the inverse agrees: (5 · 4 - 2 · 2 · 2 + 4 · 1) / 16 = 1. The transposed triangle gives (0.75, 0.5) and distance 0.8125.

**Why this example?** Both faults show at once, and neither shows with the identity matrix.

### Brute force

Write the density with the two by two inverse and loop over stalls, groups and rounds. It is right, but 5000 stalls, 4 groups and 20 rounds are 400,000 densities in plain Python, a second or more.

### Optimal

Keep the array program. The covariance is `low @ low.T`, so undoing it on a gap starts with `low` itself, not with its transpose. The determinant is the square of the product of the diagonal, so the sum of the logs is already half of the log determinant and needs no factor 0.5.

## Writing The Solution

Read the input, call `fit_clouds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k · rounds) and the extra space is O(n · k).

Common mistake: Making the history a running maximum. The graph looks right and the groups are still wrong.

**When a quantity that cannot fall does fall, test the smallest piece that produces it.**
