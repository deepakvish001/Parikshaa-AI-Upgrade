## Problem

**Work out all sizes, crops and parameters of a U-Net, after growing the photo to the next size that works.**

```text
Input               Output
1                   18 20
14 19 1 2 1 3 0 1   14 16 4 4 4
                    2 4 431
```

Height 14 dies on the way up, so 18 is used; width 19 becomes 20. Both skips lose 4 pixels at each side, and the layers add up to 431 parameters.

## Understand The Problem

- Height and width are two separate walks with the same rule.
- The crop is half of the difference, because it is taken at both sides.
- After joining, a level has twice its own number of channels.

> **Note:** The crop at a level does not depend on the photo's size: the pixels lost below that level are always the same.

## Coming Up With The Solution

### Example 1: a two-level network for a pond

Kernel 3, no padding, two levels, input 44. The skips are 40 and 16, the bottom is 4. Up: 8 against 16 crops 4, then 4 is left; 8 against 40 crops 16, and the output is 4.

**Why this example?** The top crop, 16, is much larger than the lower one, which surprises most people.

### Brute force

Write down all layers and push side after side through them until one passes. That is quick enough here, since a working side is never more than 2^D away once the photo is large.

### Optimal

Start at the bottom. Find the smallest bottom that is still alive after the way up, then undo the way down: add what a block takes, double, and so on. That gives the first working side. One more pixel at the bottom means 2^D more in the photo, so round up from that first side.

## Writing The Solution

Read the input, call `unet_ledger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(D) and the extra space is O(D).

Common mistake: Rounding up to a multiple of 2^D. Without padding the working sides are shifted: 572 works in the classic network although it is not a multiple of 16.

**Follow one side through the net, and write down what each layer does to it.**
