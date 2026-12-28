## Problem

**Shrink a photo, weigh the kept values, put them back at their old places, and send a gradient the whole way back.**

```text
Input           Output
1               0.000 15.000 0.000 0.000
1 2 3 2 1 2 4   0.000 0.000 0.000 0.000
1 5 2           0.000 12.000 0.000
3 4 0           0.000 0.000 0.000
2 3             0.000 20.000
1 4 1 1
1 1 1 1
```

Both windows write on the same canvas pixel, 10 and then 15. Only 15 is seen, so only the second window and its weight get a gradient.

## Understand The Problem

- Places are rows and columns of the photo, used as they are on the canvas.
- On the canvas a later window replaces an earlier one; nothing is added up.
- `dw` has the shape of the small picture, `dx` the shape of the photo.

> **Note:** With all weights equal, windows that share a peak write the same number, so libraries may leave the winner open. Here the weights make the rule visible.

## Coming Up With The Solution

### Example 1: one row, window 2, step 1

The row 1 6 2 with weights 2 and 3. Both windows keep the 6 in column 1. The first writes 12, the second 18, so the canvas is 0 18 0. With `gu` = 1 5 1 the second weight gets 5 · 6 = 30, the pixel gets 5 · 3 = 15, the first weight gets 0.

**Why this example?** It is the smallest case where a number is computed but never seen.

### Brute force

Visit each window, scan its pixels, write, and note the writer. With a window of 32 by 32 that is about 29 million looks in Python.

### Optimal

Compare all windows at once, one place inside the window after another. Turn the winner into a row and a column, drop those outside the canvas, and find for each canvas pixel the highest window number that writes there. These windows alone write, read their gradient from `gu`, and multiply it by the weight for `dx` and by the kept value for `dw`.

## Writing The Solution

Read the input, call `peaks_round_trip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C · Ho · Wo · k^2) and the extra space is O(C · (H · W + H2 · W2)).

Common mistake: Reading `gu` at every remembered place. A window whose number was written over changes nothing, so its gradient is 0.

**A gradient only goes back along a path that a number really travelled to the end.**
