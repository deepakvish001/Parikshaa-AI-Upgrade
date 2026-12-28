## Problem

**Repair a program so that it returns the average of the squared differences between each guess and its own truth.**

```text
Input      Output
2          2.666667
3          9.000000
40 52 65
42 50 65
1
7
10
```

The guesses miss by -2, 2 and 0. The squares add up to 8, and 8 / 3 = 2.666667.

## Understand The Problem

- `guess` has shape `(n, 1)`: a table with one column.
- `truth` has shape `(n,)`: a plain list.
- The answer is one number for each class.

> **Note:** This bug is famous because nothing breaks. The model trains, the number moves, and only its size is wrong. Checking the shapes first finds it in a minute.

## Coming Up With The Solution

### Example 1: two children on a small scale

Guesses 1 and 5, truths 1 and 5. The right squares are 0 and 0, so the error is 0. The broken program also makes 1 - 5 and 5 - 1, with squares 16 and 16. Its average is 32 / 4 = 8.

**Why this example?** The guesses are perfect, so every bit of the 8 comes from pairs that should never meet.

### Brute force

One loop over the children, adding the square of each child's own difference. It is right and simple, and it is a good way to check the fast version.

### Optimal

Broadcasting compares shapes from the right. In `(n, 1)` and `(n,)` the 1 meets `n`, so the column is stretched, and the result has shape `(n, n)`. Take the only column out with `guess[:, 0]`. Now both shapes are `(n,)`, and the minus works place by place.

## Writing The Solution

Read the input, call `mean_squared_error`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Changing the average and not the difference. Dividing by another number cannot remove the pairs that do not belong.

**Before you subtract, say both shapes aloud.**
