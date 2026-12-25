## Problem

**How do you turn a log of repeated readings into slips of at most `k` seconds without a Python loop?**

```text
Input               Output
1                   3 2 3 2 2 5 2
9 3
0 0 2 2 2 2 2 5 5
```

The first two seconds are dark. Colour 2 lasts five seconds, which with `k = 3` gives slips of 3 and 2. Colour 5 lasts two seconds and needs one slip.

## Understand The Problem

- A run ends at every change of colour, including a change to or from dark.
- Dark runs take part in splitting but are never written.
- A slip never has length `0`.

> **Note:** find the runs first and remove the dark ones afterwards.

## Coming Up With The Solution

### Example 1: a run that fits exactly

Take `a = [0, 8, 8, 8, 8]` with `k = 2`. The starts are positions 0 and 1, so the lengths are 1 and 4. The dark run is dropped. Length 4 needs `(4 + 2 - 1) // 2 = 2` slips, and the last one gets `4 - 1 * 2 = 2`.

**Why this example?** the length divides by `k`, which is where a remainder formula gives a wrong `0`.

### Brute force

Walk the log with two indexes and cut every run into pieces. It is correct and linear, but each step is slow Python work; the array version does the same in a few passes inside NumPy.

### Optimal

Compare each reading with the one before it and put `True` in front, because the first reading always starts a run. The positions of `True` are the starts, and differences between them, with `n` added, are the lengths. Keep the lit runs. Each needs `count = (length + k - 1) // k` slips. Make an array of `k` with `count.sum()` places, then overwrite the last slip of every run, found with `np.cumsum(count) - 1`, with `length - (count - 1) * k`. `np.repeat` gives the colours.

## Writing The Solution

Read the input, call `slips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: deleting the zeros first, which joins two flashes that were separate.

**Run starts are where neighbours differ; everything else follows from their positions.**
