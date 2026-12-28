## Problem

**From the gradient of a layer's outputs, find the gradients of its kernel, its bias and its input.**

```text
Input       Output
1           8.000 -1.000
1 1 3 4     30.000 5.000
1 2 2 2 0   9.000
1 0 2 1     10.000 20.000 -1.000 -2.000
3 1 0 5     30.000 40.000 -3.000 -4.000
9 9 9 9     0.000 0.000 0.000 0.000
1 2
3 4
10 -1
```

The kernel's top left number met the pixels 1 and 2 at two places with 10 and -1, which gives 8. The last row was never read, so it gets 0.

## Understand The Problem

- `dw` adds up over places and pictures.
- `db` is the plain sum of `g` for each output channel.
- `dx` has the shape of `x`, also where nothing was read.

> **Note:** The bias has no part in the gradients of the kernel and the pixels. It only shifts each output, and its own factor is 1.

## Coming Up With The Solution

### Example 1: a strip of four pixels

The strip is 1, 2, 3, 4, the kernel is 5, 6, the step is 2 and g is 1 and 10. The first kernel number read 1 and 3: 1 + 30 = 31. The second read 2 and 4: 2 + 40 = 42. The pixels get 5, 6, 50, 60, and the bias gets 11.

**Why this example?** No pixel is read twice here, so each term can be seen alone.

### Brute force

Go through all outputs and all their products. With 78,000 outputs and 676 products each that is over 50 million steps, too slow in plain Python.

### Optimal

A product w · x inside y sends g · x to w and g · w to x. For one kernel place the pixels it reads form a grid of the size of `g`, starting at that place and moving by `s`. So one array product gives that place's part of `dw`, and a second one gives what to add to the same grid of pixels. The loop runs only over the kernel's places. Unread rows are never touched and stay 0. Cut the padding off at the end.

## Writing The Solution

Read the input, call `stencil_gradients`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N · O · Ho · Wo · C · kh · kw) and the extra space is O(N · C · (H + 2p) · (W + 2p) + N · O · Ho · Wo).

Common mistake: Working out the size of `dx` from `g`, the kernel and the step. The leftover rows are lost that way, and the shape no longer fits `x`.

**Every use of a number adds one term to its gradient, and a number that is never used gets 0.**
