## Problem

**Walk a noisy picture down to day 0, keep the known pixels on the right day, and repeat pieces of the way by the timetable.**

```text
Input         Output
1             3
2 1 2 1 2 5   1.000000 3.970833
0.36 0.4375
1 9
1 0
0 0
0.5 0
0 0
1 3
0 0
0 0
0 0
1 0
```

The days go 2, 1, 2, 1, 0; the known pixel is the photo's own value and the torn one ends at 3.970833.

## Understand The Problem

- Every move uses one block of noise, up moves too.
- The model sees the whole picture; only its torn part is kept.
- An up move changes the known pixels as well.

> **Note:** In one pass the known part changes without looking at the filled part. Going up and down again gives the model a chance to make the two agree.

## Coming Up With The Solution

### Example 1: two days up

Betas 0.2 and 0.5. After one day x is multiplied by the root of 0.8 and the noise has variance 0.2. After the second the factor is the root of 0.4 and the variance 0.2 * 0.5 + 0.5 = 0.6. So k = 0.4 and the noise has 1 - k.

**Why this example?** The variance 0.6 is neither the sum 0.7 of the betas nor the last beta.

### Brute force

Follow every pixel with plain loops and add the days of an up move one at a time.

### Optimal

Make the shares once by a running product, with 1 in front for day 0. A down move takes the photo with the share of day t - 1. An up move needs k = share of m + J over share of m. Count the up moves of each day; the check stands right after a down move, so an up move never triggers another.

## Writing The Solution

Read the input, call `fill_corner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(M B D^2) and the extra space is O(M B D).

Common mistake: Going up with the share of day m + J itself. That is right only for a clean picture, and this one already carries the noise of day m.

**All pixels of a picture must always belong to the same day.**
