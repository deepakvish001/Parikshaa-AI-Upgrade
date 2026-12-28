## Problem

**Measure every penalty on rows its model has not seen, then take the largest penalty that is as good as the best one.**

```text
Input     Output
1         1.125000000 2.259765625 2.039062500
4 1 2 3   2.000000000 1.125000000 14.000000000
0
2
0
2
0 4 1 3
1 1 2 2
2 30 14
```

Penalty 2 has the smallest mean, 1.125, and the standard error 1.125. The level is 2.25, so 14 with mean 2.039 is chosen and 30 with mean 2.26 is not.

## Understand The Problem

- The average of the folds is plain: a small fold counts as much as a large one.
- Averages for centring come from the learning rows only.
- The penalties come in any order, so look for the largest value, not the last place.

> **Note:** The standard error is itself a rough number, because the folds share most of their learning rows. The rule is a sensible habit, not a proof.

## Coming Up With The Solution

### Example 1: three folds

Fold errors 2, 4 and 6. The mean is 4. The squares of -2, 0 and 2 add up to 8, and 8 / 2 = 4 has the root 2. The standard error is 2 / √3 = 1.155, so the level is 5.155.

**Why this example?** It keeps the two roots apart: K − 1 inside the spread, √K under it.

### Brute force

Build and solve the equations again for each of the 2,000 pairs of fold and penalty. With 60 clues and many rows this repeats nearly the same work 200 times.

### Optimal

Inside one fold only the penalty changes. Centre the learning rows, split `X^T X` into directions `V` with sizes `s`, and divide each part of `V^T X^T y` by `s + λ`. One product with `V` gives the weights of all penalties, one more gives all guesses for the hidden rows. The rest is a table of K rows and L columns.

## Writing The Solution

Read the input, call `pick_penalty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K · (n d^2 + d^3 + n d L)) and the extra space is O(n (d + L)).

Common mistake: Centring the whole table before the split. The hidden rows then help to build the model, and the error looks different from what new months will give.

**Hide first, learn second, and among equals keep the simpler model.**
