## Problem

**Repair a block with two roads so that they are added before the last ReLU and the side road always matches in shape.**

```text
Input               Output
1                   1 2 1 3
1 2 1 3 1 2 1       1.5000 0.0000 3.5000
3 1 6               3.0000 7.0000 6.0000
0 2 1
1 -1
0 0 0 0 1 1 0 0 0
-0.5
1
```

The main road brings -1.5, -2.5 and -2.5 to channel 0. The starter cuts these to 0 first and prints 3, 1, 6, the input unchanged.

## Understand The Problem

- $F(X)$ may be below zero; that is how a block takes something away.
- The output is never below zero, because a ReLU ends the block.
- Equal channel counts do not mean equal shapes: the stride matters too.

> **Note:** The shortcut is what makes very deep networks trainable. The gradient can walk back along it without passing the three kernels.

## Coming Up With The Solution

### Example 1: one place, two orders

The input is 5 and the main road gives -3. Adding first gives ReLU(2) = 2. With the ReLU first, the main road becomes 0 and the answer stays 5. Whatever is learned, such a block could only add.

**Why this example?** One negative number is enough to tell the two orders apart.

### Brute force

Work out each place with loops over channels and weights. It is right and good for checking, but slow on real maps.

### Optimal

Keep the three convolutions, but drop the ReLU after the third. Use `wp` when the stride is not 1 or the channels change, else the input itself. Add the two roads, then apply the last ReLU. No slice is needed: when the condition is right, the shapes match on their own.

## Writing The Solution

Read the input, call `shortcut_block`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N H W (M C + 9 M M + O M)) and the extra space is O(N M H W · 9).

Common mistake: Cutting the input to size with a slice. The shapes fit, no error appears, and the block adds the wrong part of the photo.

**Add first, bend after; and when a slice silences a shape error, ask what the error wanted to say.**
