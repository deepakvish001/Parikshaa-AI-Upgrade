## Problem

**Follow the shape through the layers and name the first layer whose needs are not met.**

```text
Input            Output
2                8 32 40
3 32 40 5        8 16 20
conv 3 8 5 1 2   4 7 9
pool 2 2         252
conv 8 4 3 2 0   10
flatten          all layers work
dense 252 10     6 7 7
3 9 9 3          6 3 3
conv 3 6 3 1 0   layer 3 cannot work
pool 2 2
conv 3 8 3 1 1
```

In case 1 every need is met. In case 2 the first layer makes 6 channels, the pool keeps them, and the next convolution was written for 3.

## Understand The Problem

- The channels change only in `conv`; the pool never touches them.
- `dense` does not look at rows and columns, it needs one flat list.
- The shape after a layer that fails is never printed.

> **Note:** Real frameworks report the same faults, only later and with longer messages. Most of them are a dense layer made for another photo size.

## Coming Up With The Solution

### Example 1: a short list

Take the shape (3, 11, 11). `pool 3 2` gives (11 − 3) // 2 + 1 = 5, so (3, 5, 5). `flatten` gives 75. A `dense 48 4` after it wants 48 numbers, so layer 3 cannot work.

**Why this example?** The number 48 would be right for a photo of side 9, which gives 4 by 4 after the pool. This is the usual fault.

### Brute force

Push the window along each side and count its places. That is right, and a good check of the rule, but the rule needs only one division.

### Optimal

Keep the current shape as a tuple. Its length says whether it is a photo or a list. For each layer check first, then compute. The check for the window comes before the division, and the function returns the moment a need is not met.

## Writing The Solution

Read the input, call `trace_shapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Dividing first and looking for a result of 0. In Python (5 − 6) // 2 + 1 is 0, but in a language that rounds towards zero it is 1, and the fault is missed.

**Ask what a layer needs before you ask what it gives.**
