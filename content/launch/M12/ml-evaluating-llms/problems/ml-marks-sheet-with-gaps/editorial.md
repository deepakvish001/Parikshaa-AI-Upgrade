## Problem

**Score each reply from an incomplete sheet, and tell for each line how far two markers agree beyond luck.**

```text
Input     Output
1         0.781250 0.000000 0.625000
3 2 4 2   0.142857 1.000000
3 1
1 0
4 2
1 4
3 -1
3 -1
2 4
3 1
```

On line 0 one pair in three is equal, and luck would give 2/9. So (3/9 - 2/9) / (7/9) = 1/7.

## Understand The Problem

- A blank line leaves both the sum and the weights below it.
- A blank must-pass line fails the reply.
- Agreement looks only at replies with two marks on that line.

> **Note:** Low agreement means the line is badly worded, not that one marker is bad. Teams rewrite such a line before they trust any score on it.

## Coming Up With The Solution

### Example 1: two markers who love the top mark

On ten replies each marker gives nine times 2 and once 0, on different replies. So p = 0.8. Luck gives 0.9 · 0.9 + 0.1 · 0.1 = 0.82. The agreement is -0.02 / 0.18 = -0.11.

**Why this example?** 80 percent sounds fine, yet it is a little worse than luck.

### Brute force

Loop over replies and lines with exact fractions. It is easy to trust, but Python does every one of the 100,000 boxes on its own.

### Optimal

Start from the mask of filled boxes. Its sum over the markers gives the divisor of the joint marks; its product with the weights gives each reply's own total. For luck, compare the marks with all levels through one more axis and keep only replies marked twice. Multiplied by `m * m` all counts are whole, so the case q = 1 is an exact test.

## Writing The Solution

Read the input, call `mark_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n c top) and the extra space is O(n c top).

Common mistake: Letting `-1` into a mean, or filling it with 0. An empty box is not a bad mark.

**Decide first who counts, for each formula on its own, and only then divide.**
