## Problem

**Count the multiplications of all attention layers and the bytes of all their maps, exactly.**

```text
Input                Output
2                    264 72
1 2 1 3 4 float32    24960 4800
2 4 3 10 8 float16
```

One layer with 3 tokens needs 192 multiplications for the four matrices and 72 for scores and mixes. Its 2 maps of 9 numbers take 72 bytes.

## Understand The Problem

- The work of scores and mixes does not depend on the number of heads.
- The memory of the maps does: each head keeps a map of its own.
- Batch and layers simply multiply both answers.

> **Note:** For short texts the four matrices cost more. When `n` passes twice `d`, scores and mixes take over, and they grow with the square of `n`. This is why long texts are expensive.

## Coming Up With The Solution

### Example 1: 5 tokens, size 6, 3 heads

The matrices take 4 · 5 · 36 = 720. A head has size 2, so its scores take 5 · 5 · 2 = 50 and its mix 50 more: 100 a head, 300 for 3 heads. Together 1020. The maps hold 3 · 25 = 75 numbers, in float64 600 bytes.

**Why this example?** It shows the head size and the number of heads cancelling: 2 · 25 · 6 is also 300.

### Brute force

Add up head by head, layer by layer and text by text. It is right but hides the pattern, and you want to see at once what happens when `n` doubles.

### Optimal

One layer and one text take `4nd²` plus `2n²d` multiplications, and the maps hold `heads · n²` numbers. Multiply by `layers` and `batch`, and the maps by the bytes of one number, all in Python's whole numbers.

## Writing The Solution

Read the input, call `attention_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Writing `d / heads` with a single slash. The answer becomes a float and its last digits are wrong once it has more than about 16 of them.

**Heads are free in work but not in memory, and tokens are paid for twice.**
