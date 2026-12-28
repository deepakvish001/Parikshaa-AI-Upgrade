## Problem

**For each layer count what it stores and how many multiply-adds one photo needs.**

```text
Input            Output
1                112 25920
3 20 12 4        0 0
conv 4 3 1 1 1   600 1800
pool 2 2         190 180
conv 6 5 2 0 0   902 27900 3 1
dense 10 1
```

The second convolution stores the most, 600 numbers, but does only 1,800 of the 27,900 steps. The first stores 112 and does 25,920.

## Understand The Problem

- A convolution's params do not depend on the size of the photo; its work does.
- A dense layer's params do depend on it, through the number of values it reads.
- Biases are stored but not counted as work here.

> **Note:** This is why networks end in a pool over the whole map: it takes away the large dense layer. And it is why the first layers, with their large maps, are made cheap.

## Coming Up With The Solution

### Example 1: one layer, two photo sizes

`conv 8 3 1 1 0` on 4 channels has 8 · 4 · 9 = 288 weights. On a 10 by 10 photo the work is 28,800. On 20 by 20 it is 115,200, four times as much, with the same 288 weights.

**Why this example?** Doubling the side makes four times the places, and nothing new to store.

### Brute force

Visit every output place and add up the weights used there. For a real photo that is millions of visits to get one product.

### Optimal

Carry the shape (C, H, W). For a convolution work out the new side first, then multiply the weights by the new places. A pool only changes the shape. A dense layer reads C · H · W numbers and leaves the shape (out, 1, 1), so the next dense layer needs no special case.

## Writing The Solution

Read the input, call `network_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Using the old side for the work. With stride 1 and a border the two are equal, so the fault stays hidden until a stride of 2 comes.

**Store by the kernel, work by the kernel times the places.**
