## Problem

**Bring every row of a `(B, T, D)` array to one level in two ways, from its own numbers only.**

```text
Input            Output
1                -1.3416408 -0.4472136 0.4472136 7.6832816
1 2 4 0.000001   0.0000000 0.0000000 0.0000000 5.0000000
1 1 1 2          0.3651484 0.7302967 1.0954451 2.9211870
0 0 0 5          0.9999999 0.9999999 0.9999999 1.9999999
10 20 30 40
3 3 3 3
```

The row 10, 20, 30, 40 has mean 25 and spread 11.18, so the first way gives -1.34, -0.45, 0.45 and then 2 times 1.34 plus 5. The constant row loses everything to its mean and only the shifts stay.

## Understand The Problem

- One row is one word: no other word and no other sentence changes its result.
- `gain` and `shift` belong to the `D` places, not to the rows.
- The second way never uses `shift`.

> **Note:** The rows do not depend on the batch, so the same code works in training and in use, and for a batch of 1.

## Coming Up With The Solution

### Example 1: a row of three

Take the row 1, 2, 6 with gain 1, shift 0 and a tiny eps. The mean is 3, the distances are -2, -1, 3 and the variance is 14 / 3 = 4.667, with root 2.160. The first way gives -0.926, -0.463, 1.389. The average square is 41 / 3 = 13.667 with root 3.697, so the second way gives 0.271, 0.541, 1.623.

**Why this example?** The mean is not zero here, so the two ways clearly differ.

### Brute force

Loop over all sentences and words and add up each row by hand. It is right, but Python then does every addition itself.

### Optimal

Take the mean over the last axis and keep that axis, so the result has shape `(B, T, 1)` and can be taken away from every row at once. Do the same for the squared distances and for the squares of `x`. Add eps to each average, then take the root. The gains stretch over all rows because their only axis meets the last one.

## Writing The Solution

Read the input, call `level_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B T D) and the extra space is O(B T D).

Common mistake: Adding eps after the root. With eps at 0.000001 nobody notices; with a small variance or a larger eps all the numbers move.

**Each row is levelled by itself: average over the last axis and keep that axis.**
