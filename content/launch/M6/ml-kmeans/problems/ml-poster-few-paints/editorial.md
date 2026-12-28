## Problem

**Choose `k` paints so that the mean squared distance from each pixel to its nearest paint is small.**

```text
Input                               Output
1                                   200.0000 52.0000 50.0000
1 4 2                               12.0000 0.0000 0.0000
10 0 0 14 0 0 200 50 50 200 54 50
```

The colours form two pairs, and the middle of each pair is 2 away from both of its pixels.

## Understand The Problem

- A paint is the mean of its pixels, so it is usually not a colour of the image.
- Equal pixels can be counted once with a weight, which makes the work smaller.
- The bar is 1.3 times a careful error: the paints may differ, the quality may not.

> **Note:** The image arrives as `uint8`. Subtracting two such numbers wraps around, so 5 minus 250 becomes 11. Turn the pixels into floats first.

## Coming Up With The Solution

### Example 1: one brightness only

Pixels 0, 100 and 240 with 2 paints. Starting from 0 and 100, the rounds stop at paints 0 and 170 with the squared error 70 * 70 * 2 = 9,800. Starting from 100 and 240, they stop at 50 and 240 with 50 * 50 * 2 = 5,000. The second start wins.

**Why this example?** Both runs stop by themselves, yet at different errors, so stopping is no proof of a good answer.

### Brute force

Try every set of `k` colours as a start. A photo with 5,000 colours and 8 paints has more than 10^24 sets, so this works only for tiny images.

### Optimal

Draw the starting paints one after another, with squared distance to the nearest paint as the chance. Then repeat "nearest paint, mean" until nothing changes. Do this about twenty times with a fixed seed and keep the smallest error.

## Writing The Solution

Read the input, call `pick_paints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(tries rounds m k) and the extra space is O(m k).

Common mistake: Starting from the first `k` pixels. They are mostly background, so several paints share one colour and a small bright part gets none.

**k-means finds a resting place, and good starts with a few tries make it a good one.**
