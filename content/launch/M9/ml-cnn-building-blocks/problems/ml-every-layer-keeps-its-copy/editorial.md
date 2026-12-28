## Problem

**Run a block in which every layer reads all earlier channels, then bring the gradient of the whole output back to the input and to every kernel.**

```text
Input     Output
1         1 -2
1 1 2 2   2 0
1 1 1 1   7 0
1 -2      10 1
2         4
1         1
3         2
1 1
1 1
1 2
```

The first number of x reaches the loss in four ways, which bring 1, 1, 2 and 6, together 10.

## Understand The Problem

- The output is the whole wall, so `g` has a part for x and for every layer, not only for the last one.
- The cut at 0 belongs to the reader. The wall keeps negative numbers.
- Kernel l has one weight table for every channel hung before it, so later kernels are deeper.

> **Note:** The number of ways from x to the end doubles with each layer. With 24 layers there are over 16 million, so ways are never followed one by one.

## Coming Up With The Solution

### Example 1: a wall with two layers of one number

x = 3, K1 = (1), K2 = (2, −1), g = (0, 0, 1). The wall is 3, 3, 3. Layer 2 sends 2 to x and −1 to layer 1. Layer 1 has 0 − 1 = −1 and sends −1 · 1 to x. In total x gets 2 − 1 = 1.

**Why this example?** The two ways have different signs, so losing one of them gives a clearly wrong 2 or −1.

### Brute force

Write down every product of the forward run, then walk the list backwards. It is right but handles each product alone, millions of them.

### Optimal

Forward, join each new result to the wall. Backward, start a table with a copy of g and visit the layers from last to first. The rows of layer l are complete then, because all its readers come later. Send them through `conv_back`, set the places at or below 0 to nothing, and add the rest to the rows of all earlier channels. The first C rows are the answer for x.

## Writing The Solution

Read the input, call `dense_block`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L^2 G^2 H W k^2), with one forward and one backward call a layer, and the extra space is O(size of the wall and of the kernels).

Common mistake: Writing over instead of adding. A channel with three readers needs all three shares and its own part of g.

**One output, many readers: add up all their gradients before you pass anything on.**
