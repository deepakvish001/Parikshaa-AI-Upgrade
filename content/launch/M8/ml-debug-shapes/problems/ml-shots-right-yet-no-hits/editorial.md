## Problem

**Repair a cross entropy report so that every clip is judged by the score of its own true shot.**

```text
Input   Output
1       0.01338590 5.01338590
2 3     1
5 0 0
0 0 5
0 0
```

Both clips are drives. The first gives column 0 the score 5, so its loss is small and it is a hit; the second is sure of the wrong shot.

## Understand The Problem

- Labels run from `0` to `c - 1` and are column numbers already.
- The loss is small only when the true column holds the largest score by far.
- Hits use the same labels as the loss.

> **Note:** Some data sets do count from 1, and then taking 1 off is right. Look at the smallest and the largest label of the file before deciding.

## Coming Up With The Solution

### Example 1: three shots

Scores 9, 0, 4. For label 0 the true score is 9, a loss near 0. The found program reads column -1, which is the last one, and uses 4: a loss near 5. For label 2 it uses 0: a loss near 9.

**Why this example?** Three different scores show at once which column was read.

### Brute force

Loop over the clips and read `z[truth]`. It is right, only slow for many clips.

### Optimal

Use `labels` directly as the column index next to `np.arange(n)`, and compare the largest column with the same `labels`.

## Writing The Solution

Read the input, call `shot_losses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n c) and the extra space is O(n c).

Common mistake: Stopping the index at 0 with a maximum. Class 0 then looks right, while every other class is still read one column too early.

**A wrong index that is legal gives no error, so test each class once by hand.**
