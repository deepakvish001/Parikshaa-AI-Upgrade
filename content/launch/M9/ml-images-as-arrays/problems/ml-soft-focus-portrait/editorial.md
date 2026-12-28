## Problem

**Blur a grey photo with bell-shaped weights and a mirrored border, then mix it with the sharp photo.**

```text
Input          Output
2              21.290154 78.709846 21.290154
1 3 0.5 1.00   60.000000 60.000000
0 100 0        60.000000 60.000000
2 2 1.0 0.50
60 60
60 60
```

The bright middle pixel keeps 78.71 of its 100, and each side gets 21.29, since the mirror shows the bright pixel on both of its sides.

## Understand The Problem

- `sigma` sets the width of the bell and also the reach `r`.
- The weights are divided by their own sum.
- `s` is how much of the blur is used; 0 gives back the photo.

> **Note:** Many libraries offer two mirrors. One repeats the border pixel and the other, used here, does not. Only pixels near the border differ, so it is easy to miss.

## Coming Up With The Solution

### Example 1: a short row with a mirror

Take the row 10, 20, 40 and the weights 0.25, 0.5, 0.25. The first pixel sees 20, 10, 20: 15. The middle one sees 10, 20, 40: 22.5. The last sees 20, 40, 20: 30.

**Why this example?** Both ends use the mirror, and neither repeats its own border pixel.

### Brute force

Each pixel adds up a full square of neighbours. With `r = 30` that is 3721 products a pixel, more than 200 million for the largest photo.

### Optimal

The weight is a row part times a column part, so the double sum splits. Blur every column with the 61 weights, then blur that result along the rows: 122 products a pixel. In NumPy, shift the whole photo by `k` places, multiply by one weight and add, for each `k` in turn.

## Writing The Solution

Read the input, call `soft_focus`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H · W · r) and the extra space is O(H · W).

Common mistake: Dividing by $\sigma\sqrt{2\pi}$. That is the area of the smooth curve, not the sum of a few weights; for a small sigma a white wall turns grey or passes 255.

**Make the weights sum to 1, and spend them one axis at a time.**
