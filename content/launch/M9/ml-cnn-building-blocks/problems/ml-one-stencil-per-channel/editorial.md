## Problem

**Filter each channel with its own stencil, cut to 0..6, mix the channels at every place, and compare the work with a normal layer.**

```text
Input               Output
1                   1 2 1 2 1.00000000
1 2 1 3 2 1 2 1 0   9.0000 6.0000
1 2 5               -0.5000 4.0000
3 0 1
1 1
1 -1
1 2
0.5 -1
0 1
```

The 7 of channel 1 becomes 6 and the −1 of channel 2 becomes 0 before the mix, so the second place gives 6 and 4.

## Understand The Problem

- Step 1 keeps the number of channels; only step 2 changes it.
- The cut sits between the two steps. Without it the pair could be written as one normal layer.
- Height, width and the number of photos cancel out in `share`.

> **Note:** The share of the weights without bias is the same number, because every weight is used once at every place.

## Coming Up With The Solution

### Example 1: a layer from 32 to 64 channels

With 3 by 3 stencils one place costs 32 · 9 = 288 to look and 32 · 64 = 2048 to mix, together 2336. The normal layer needs 32 · 64 · 9 = 18432. The share is 0.1267, about one eighth.

**Why this example?** It shows that the mix, not the look, is now the larger part of the work.

### Brute force

Visit every place, channel and stencil weight in loops. The largest case has over 11 million products, which takes plain Python seconds.

### Optimal

For each place (a, b) of the stencils take one stepped slice of the padded photos and multiply channel c by its single weight. Add up these kh · kw slices and cut to 0..6. The mix is one contraction over the channel axis, and the bias is added per output channel. The share is (kh · kw + O) divided by (O · kh · kw).

## Writing The Solution

Read the input, call `thin_layer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N A B C (kh kw + O)) as whole-array sums, and the extra space is O(N C H W + N O A B).

Common mistake: Summing over the channels in step 1. That is a normal layer again, and every stencil sees colours that are not its own.

**Look inside each channel first, then mix across channels: two sums in place of one product of sizes.**
