## Problem

**For each pixel, follow its ray through soft coloured balls and report the colour, the opacity and the mean depth.**

```text
Input                     Output
1                         0.632121 0.000000 0.367879 0.632121 0.877541
2 2 1 0 2                 0.713495 0.000000 0.286505 0.713495 0.848645
100 100 50 50
1 0 0
0 1 0
0 0 1
0 0 0
0 0 1
0 0 0 1000000 0.5 1 0 0
50 50
125 50
```

With density 0.5 and length 1 a slab stops 0.393469 of its light. The second slab gets only the 0.606531 left, so it stops 0.238651 of the whole.

## Understand The Problem

- The slabs are cut by depth, so each has the same thickness for every pixel.
- The colour of a place without haze does not matter: its weight is 0.
- The weights and the light that passes everything add up to 1.

> **Note:** This sum is smooth in every ball, so a model can be trained from photos alone: compare the painted pixel with the real one and send the slope back.

## Coming Up With The Solution

### Example 1: two thin sheets

Two slabs stop 0.5 and 0.8 of what reaches them, at depths 1 and 3. The weights are 0.5 and 0.5 · 0.8 = 0.4, the opacity 0.9. The mean depth is (0.5 + 1.2) / 0.9 = 1.889.

**Why this example?** It shows that a denser slab behind can still weigh less than a thinner one in front.

### Brute force

Follow every ray slab by slab and ask every ball. Five million exponentials in a plain loop take far too long.

### Optimal

The pixel's step at depth 1 is $d = R^\top ((u - c_x)/f_x, (v - c_y)/f_y, 1)$ and all places are $C + z\,d$. Add up the balls for all places together. With $\tau = \sigma \ell$ and $\ell = h\,\|d\|$, the light in front of slab $i$ is $e$ to minus the sum of the earlier $\tau$.

## Writing The Solution

Read the input, call `paint_pixels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · slabs · b) and the extra space is O(n · slabs).

Common mistake: Taking the slab's thickness for the length of the ray in it. In the middle of the photo nobody notices; at the border the haze becomes too thin.

**A weight is what a slab stops of the light that the slabs before it let through.**
