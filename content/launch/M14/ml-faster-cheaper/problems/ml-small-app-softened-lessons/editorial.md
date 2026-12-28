## Problem

**Work out how far the small model is from the truth and from the big model, and how each of its scores should move.**

```text
Input       Output
2           0.346574
1 2 2 0.5   -0.250000 0.250000
0 0         0.924234
0 0         0.462117 -0.462117
0
1 2 2 0.5
2 0
0 2
-1
```

In case 1 both models say half and half. Only the true kind teaches: 0.5 · log 2 = 0.346574.

## Understand The Problem

- `Z` belongs to the small model; the slopes are asked for it only.
- `-1` removes the first part of a photo, not the photo from the mean.
- `T` is used in the second part only.

> **Note:** The factor T squared keeps the soft part's slopes from fading when the softness grows.

## Coming Up With The Solution

### Example 1: one photo, softness 2

Small scores (2, 0), big scores (0, 0), no true kind, a = 1. The small model's soft chances are 0.731 and 0.269, the big one's 0.5 and 0.5. The slope is 2 · (0.731 - 0.5) = 0.462 for the first score and -0.462 for the second. So the first score must fall.

**Why this example?** The two slopes add up to 0, as always with a softmax: a quick check for your own code.

### Brute force

Move each score a little and work out the loss again. That is `n · c` extra runs, and with scores in the thousands too few digits are left.

### Optimal

Take the largest score of each row away, then the log of the softmax is the score minus the log of the sum. No exp overflows and no log of 0 is taken. The slope of the hard part is chances minus one-hot. The soft part is the same with `z / T`, which gives one factor 1 / T, so T remains. A mask keeps rows without a true kind out of the hard part.

## Writing The Solution

Read the input, call `lesson`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n c) and the extra space is O(n c).

Common mistake: Writing `log_s[range(n), y]` with `-1` in `y`. Python counts from the end, so nothing crashes and the last kind is taught.

**Stay in logs, and let the chain rule take one T back.**
