## Problem

**Run every photo of a pile through every filter of a layer, where a filter reads all channels at once and has one bias.**

```text
Input               Output
1                   1 2 1 2
1 2 2 3 2 2 2 1 0   4.5000 1.5000
1 0 2               -1.0000 8.0000
0 1 1
2 1 0
1 0 3
1 0
0 1
0 1
1 0
1 1
1 1
-1 0
0 2
0.5 -1
```

Filter 1 gets 2 from each of the two channels at the first position and adds 0.5 once: 4.5. One position to the right the channels give 1 and 0, so 1.5.

## Understand The Problem

- The number of output tables is the number of filters, not of input channels.
- Channels are added into one sum; they do not stay apart.
- The photos of a pile never touch each other.

> **Note:** The word "2-D" only says how the filter moves. The filter itself is a block of numbers with a depth of $C$.

## Coming Up With The Solution

### Example 1: one pixel, three channels

The pixel is (4, 1, 3) and the kernels are 1 by 1. Filter 1 has weights (1, 0, 2) and bias 1: 4 + 0 + 6 + 1 = 11. Filter 2 has weights (0, 5, -1) and bias 0: 5 - 3 = 2. Three channels came in, two go out.

**Why this example?** Without any sliding, only the channel sum and the bias are left to see.

### Brute force

Seven loops, one for each letter of the formula. The largest case has about 120 million products, far more than plain Python can do in time.

### Optimal

Keep Python loops only for the places `(i, j)` of a kernel, at most 49. For one place, all positions of all photos read a stepped slice of the padded pile, of shape (N, C, A, B). The weights of that place have shape (O, C). Summing over the shared channel axis gives (N, O, A, B), which is added to the output. The output starts with the bias in it.

## Writing The Solution

Read the input, call `filter_photos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N O A B C kh kw), done as whole-array sums, and the extra space is O(N C H W + N O A B).

Common mistake: Adding the bias inside the loop over channels. With 32 channels it is then counted 32 times.

**One filter reads all channels, writes one table, and adds one bias.**
