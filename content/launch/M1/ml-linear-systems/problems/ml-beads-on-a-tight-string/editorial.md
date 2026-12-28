## Problem

**Find how far each bead on a tight thread sinks, for up to 50000 beads.**

```text
Input   Output
1       2.000000 3.000000
2
1 2 1
1 1
2 8
```

With sinks 2 and 3, the pulls on both beads add up exactly to the weights 2 and 8.

## Understand The Problem

- Each equation names a bead and its two neighbours only.
- The pins count as beads that never move.
- The cushion makes each bead's own number larger than its neighbours' together, so no rows need to change places.

> **Note:** Smooth curves through points, heat along a rod and many time series models lead to the same three diagonals.

## Coming Up With The Solution

### Example 1: two beads by hand

Pulls 1, 1, 1, cushions 1, 1, weights 3 and 8. Bead 0: 3 h0 - h1 = 3, so h0 = 1 + h1 / 3. Put this into bead 1: 3 h1 - h0 = 8 becomes (8 / 3) h1 = 9, so h1 = 3.375. Walk back: h0 = 1 + 1.125 = 2.125.

**Why this example?** Bead 1 needed only one fact about bead 0. With more beads, nothing older would be needed either.

### Brute force

Write the full table and clear it. For 50000 beads that is 2.5 billion places, nearly all zero.

### Optimal

Walk to the right. When a bead's turn comes, the one before it is already a number plus a multiple of this bead. Put it in and divide, and this bead becomes a number plus a multiple of the next. The last bead has the pin after it, so its value is known. Walk back and fill in the rest.

## Writing The Solution

Read the input, call `bead_sinks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Changing the diagonals inside integer arrays. NumPy cuts every fraction off in silence, and the answer looks almost right.

**Where each unknown talks only to its neighbours, one walk there and one back is enough.**
