## Problem

**Repair a tool that tells exactly how the validation loss changes when each training row is left out, after one single fit.**

```text
Input     Output
1         4.00000000 1
2 1 1 2   5.00000000 -3.00000000
0 0
2 4
2 1
```

Row 1 pulls the line up to 3 at the validation row. Without it the flat line at 0 is nearer to the true 1.

## Understand The Problem

- A negative effect means the model is better without the row.
- The bias has no penalty, but a row pulls on it like on any weight.

> **Note:** The number called `own` below is the row's leverage: close to 1 for a lonely row, near 0 in a crowd.

## Coming Up With The Solution

### Example 1: one weight, no bias

One weight and penalty 1, rows (1, 2) and (2, 2). The fit is 6 / 6 = 1. Row 1 has the miss 2 - 2 = 0, so leaving it out must change nothing: 2 / 2 = 1. Row 0 has the miss 1 and the pull 1/6. Unseen, its miss is 1.2, and the weight moves by 1.2/6 to 0.8. A new fit says 4 / 5 = 0.8.

**Why this example?** It is small enough to check the closed form against a real new fit.

### Brute force

Fit again for each of 20,000 rows. Each fit reads the whole table, so the work grows with the square of the rows.

### Optimal

Suppose row i kept its place but its y were the guess of the model without it. Then nothing would change by adding it. So the full fit differs only by its unseen miss times its pull. This gives `miss / (1 - own)`. Move the weights by it, and square the new validation misses in full.

## Writing The Solution

Read the input, call `row_effects`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) · d^2 + n · m · d) and the extra space is O(n · m).

Common mistake: Repairing only one half. The straight-line loss and the seen miss are both too tame exactly where a row is powerful.

**A row that bends the line hides its own miss.**
