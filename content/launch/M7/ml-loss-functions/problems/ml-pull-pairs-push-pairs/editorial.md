## Problem

**Repair the slope of a loss that pulls photos of one pot together and pushes different pots apart up to a gap.**

```text
Input        Output
1            20.33333333
4 2 3 6.00   -2.00000000 -2.66666667
0.00 0.00    2.00000000 2.66666667
3.00 4.00    0.00000000 0.00000000
0.00 0.00    0.00000000 0.00000000
0.00 10.00
0 1 1
0 2 0
2 3 0
```

The middle pair sits at distance 0, which gives `nan` in the broken program, and the last pair is beyond the gap, where it gives a false pull.

## Understand The Problem

- The loss was right all along, so watching it would never show the fault.
- Rows without a pair keep the slope 0.
- The mean is over pairs, not over photos.

> **Note:** The three notes are three separate faults, and each hides the others. A tiny input for each finds them faster than reading the code again.

## Coming Up With The Solution

### Example 1: a pair beyond the gap

Gap 1, positions 0 and 3, different pots. The shortage gap - d is -2. The loss cuts it to 0. The broken slope for the first photo is -2 · (-2) / 3 · (-3) = -4, so a step moves it to the right, towards the other photo.

**Why this example?** The loss of this pair is 0 and yet the photo moves: the plainest sign that slope and loss disagree.

### Brute force

Loop over the pairs and add to the two rows. The loop has no trouble with repeated rows, but 40,000 pairs a step are slow in plain Python.

### Optimal

Compute the shortage once as `np.maximum(0, gap - d)` and use it in the loss and in the slope. For different pots the rate is $-2 \cdot \text{short} / d$. Put 1 in the place of a distance of 0: the difference vector is 0 there, so the slope is 0 as asked. Then add with `np.add.at` and `np.subtract.at`, which count every repeat.

## Writing The Solution

Read the input, call `pair_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · dim) and the extra space is O((n + m) · dim).

Common mistake: Adding a small number to every distance. The `nan` goes away, but all losses and slopes are a little wrong.

**When the loss looks right and training does not, check the slope on a tiny case.**
