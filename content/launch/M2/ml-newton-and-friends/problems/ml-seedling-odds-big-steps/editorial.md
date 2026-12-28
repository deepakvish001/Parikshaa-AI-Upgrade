## Problem

**Repair a program that fits a yes-or-no model by jumping to the lowest point of a fitted bowl.**

```text
Input     Output
1         0.400000000
1 1 1 1   0.693147181 0.593015252
1
1
```

The slope is -0.5 and the bend 0.25 + 1 = 1.25, so the jump is 0.4. The broken program uses the bend 0.5 and jumps to 1.

## Understand The Problem

- `lam` appears three times: in the loss, in the slopes and in the bends.
- The losses hold the start too, so there is one more loss than there are jumps.
- A full jump may raise the loss; here it is made all the same.

> **Note:** The table of bends has a positive number added to its diagonal, so it can always be solved, even with one row and fifty columns.

## Coming Up With The Solution

### Example 1: two rows and one weight

Rows 2 and -1, labels 1 and 0, lam 0.75. At 0 both chances are 0.5. The slope is 2 times -0.5 plus -1 times 0.5, which is -1.5. The bend is 0.25 times 4 plus 0.25 times 1 plus 0.75, which is 2. The jump is 0.75.

**Why this example?** Every number can be checked by hand, and leaving out lam or using p for the bend changes the answer.

### Brute force

Add slopes and bends row by row in Python. With 2,000 rows, 50 columns and 12 jumps that is 60 million small additions, many seconds.

### Optimal

The slope of p along the score is p(1 - p), so weight the rows by it, multiply once by X transposed and add `lam` on the diagonal. Solve the system in place of building an inverse: it is cheaper and rounds less. Take the loss from the scores with `logaddexp`, which stays exact when a chance rounds to 0 or 1.

## Writing The Solution

Read the input, call `fit_odds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · (n d^2 + d^3)) and the extra space is O(n d + d^2).

Common mistake: Repairing the first fault and stopping. One-row cases look right then, and wide or far cases still fail.

**A penalty bends the loss too, so it belongs in the table of bends.**
