## Problem

**Undo the bend of a lens for many pixels, and say how many steps each took and how good the answer is.**

```text
Input           Output
1               153.993803 50.000000 2 7.110377
2 2 0.001       50.000000 50.000000 1 0.000000
100 100 50 50
0.25 0 0 0 0
175 50
50 50
```

Pixel 1 is stopped by `most` = 2 with a gap of 7.11 pixels; pixel 2 is the centre and needs one step.

## Understand The Problem

- The bend is worked out in lens coordinates, not in pixels.
- The lens numbers come as k1, k2, p1, p2, k3.
- The step that is small enough still counts, and its values are kept.

> **Note:** The gap needs no true answer. It only asks whether the answer, bent again, lands on the seen pixel.

## Coming Up With The Solution

### Example 1: x_b = 0.5 with k1 = 0.4 only

Start at 0.5: g = 1.1, x = 0.4545. Then g = 1.0826, x = 0.4618. Then g = 1.0853, x = 0.4607. The changes are 0.0455, 0.0073 and 0.0011. Check: 0.4607 · 1.0849 = 0.4998, close to 0.5.

**Why this example?** Each change is about a sixth of the one before, so a few steps are enough.

### Brute force

One pixel at a time in a plain loop is correct. With 15,000 pixels and 50 steps each it is up to 750,000 rounds of the formula in slow Python.

### Optimal

If the bend at the true point were known, one division would undo it. The guess is near the truth, so its bend is nearly right, and the new guess is nearer still. Do it for all rows at once and keep the numbers of the rows still moving, so that a settled pixel is not touched again.

## Writing The Solution

Read the input, call `straighten_kerb`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · most) and the extra space is O(n).

Common mistake: Looping until all pixels settle. The quick ones then move on and report too many steps.

**Take off the bend of your best guess, and guess again.**
