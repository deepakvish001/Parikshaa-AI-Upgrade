## Problem

**Leave one rider out and pair the others so that the gap between the strongest and weakest cycle is smallest.**

```text
Input       Output
5           0 3
9 2 7 4 3
```

Without the rider of stamina 3, the sorted riders 2, 4, 7, 9 pair as 2 + 9 and 4 + 7. Both are 11, so the gap is 0.

## Understand The Problem

- A cycle's strength is the sum of two stamina values.
- The answer needs the gap and the stamina of the resting rider, not the pairs.

> **Note:** Among equal gaps, the smallest resting stamina is printed. So scan the sorted riders from weak to strong and replace only on a strictly smaller gap.

## Coming Up With The Solution

### Example 1: seven riders with one very strong one

Take 1, 2, 3, 4, 5, 6, 100. Rest the 100: the pairs are 1 + 6, 2 + 5, 3 + 4, all 7, so the gap is 0. Rest any other rider and the 100 joins a cycle, which gives a huge gap.

**Why this example?** The middle rider looks like the natural one to rest, but here the strongest must rest.

### Brute force

Try each rider, pair the rest again and measure. That is about 5 billion steps for 99999 riders.

### Optimal

Sort the riders as b. For a fixed set, pairing the two ends inwards gives the smallest maximum and the largest minimum together, so it is best. Let m = n / 2. If the resting position r is at most m, pairs below r are b[i] + b[2m - i] and the others are b[i+1] + b[2m - i]. If r is larger, set k = 2m - r: pairs below k are b[i] + b[2m - i] and the others are b[i] + b[2m - 1 - i]. So three lists cover every case. Store prefix max and min of the first and suffix max and min of the other two.

## Writing The Solution

Read the input, call `restRider`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tandem-cargo-bikes-one-rests-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: resting the middle rider without checking the other positions.

**When one element is removed from a sorted list, the pairs change in only a few fixed ways.**
