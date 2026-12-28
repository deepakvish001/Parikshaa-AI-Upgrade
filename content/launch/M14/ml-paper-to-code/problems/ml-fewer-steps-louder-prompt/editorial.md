## Problem

**Sample images in a few steps with strong guidance, and keep every pixel in range by squeezing the clean guess.**

```text
Input             Output
1                 3.00000000
1 2 2 2 4 0 0.5   1.00000000
0.5 0.8           1.00000000 0.51441426
1
0 -1 -0.5
1 1 0.5
0 0
0 0
```

The first guess (4, 2) is squeezed to (1, 0.6667) with threshold 3. The walk then ends close to the picture asked for, with a threshold that has fallen to 1.

## Understand The Problem

- Guidance on the noise is the same as guidance on the clean image, because one is a straight line of the other.
- The threshold belongs to one image in one step.
- With the threshold at 1 the squeeze is a plain clip to the range -1 to 1.

> **Note:** If the bank holds one picture, the clean guess is that picture whatever the noise and the guidance are. It is a quick test for the whole program.

## Coming Up With The Solution

### Example 1: one pixel

Take a = 0.36, x = 0.6 and a guided noise of -1.5. The clean guess is (0.6 + 0.8 · 1.5) / 0.6 = 3. With one pixel the quantile is 3, so the squeezed value is 1. The noise that fits is (0.6 - 0.6 · 1) / 0.8 = 0, not -1.5.

**Why this example?** It shows how far the old noise can be from the one that fits.

### Brute force

Make each image alone with loops over pixels and pictures. This is the plain reading of the text and a good check.

### Optimal

Keep all images in one table. In each step call the network twice, mix, and solve for the clean image. Take the quantile along the pixels, raise it to at least 1, clip and divide row by row. Rebuild the noise, work out the share of fresh noise, and take its square off what is left under the root. The next level after the last one is 1.

## Writing The Solution

Read the input, call `generate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S · B · D · (N + log D)) and the extra space is O(B · (D + N)).

Common mistake: Moving on with the guided noise after the squeeze. The three parts then no longer agree, and the error returns in every later step.

**Change the clean image, and the noise has to follow.**
