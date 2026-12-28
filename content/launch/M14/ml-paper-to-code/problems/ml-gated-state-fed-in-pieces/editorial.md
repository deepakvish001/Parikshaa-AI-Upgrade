## Problem

**Run a gated block whose memory chooses its own step size, over a sequence that arrives in pieces.**

```text
Input         Output
1             0.69314718 0.37045019 0.19798586
1 1 1 1 1 2   0.69314718 0.55567528 0.29697879
1 1
1 1
1
0
0 1 1
1
0
0
0
1
1
1
```

The step is log 2 and the decay rate -1, so each row halves the memory. It goes 0.370450, then 0.185225 + 0.370450 = 0.555675, and the second piece only gets this right because the first one handed its memory on.

## Understand The Problem

- One step size belongs to one row and one channel; `B` and `C` belong to a row and serve all channels.
- The tail holds values from before `silu`, not after it.
- The skip term does not pass through the memory, but the gate acts on it too.

> **Note:** With a fixed step this is a plain linear filter. Because the step comes from the input, the block can almost ignore a row: a step near 0 keeps the memory and writes nothing.

## Coming Up With The Solution

### Example 1: two rows with different steps

Rate -1, B = 1. Row 1 has x = 2 and step 0.5: the memory is 0.5 · 2 = 1. Row 2 has x = 3 and step 0.1: it becomes 0.904837 · 1 + 0.1 · 3 = 1.204837. The exact hold for the input would write 0.095163 · 3 = 0.285488 instead of 0.3.

**Why this example?** It shows the decay and the simplified write side by side.

### Brute force

Update each cell alone: 3000 rows, 256 channels and 32 cells make 25 million updates with an `exp` in each, too slow in plain Python.

### Optimal

Join the tail and the new rows and mix all windows at once. Get steps, `B` and `C` for the whole piece with matrix products. The recurrence runs over time, so keep one loop over rows and update the whole (E, N) memory in it. Keep the last K - 1 rows of the joined table as the new tail; count from its length, because a slice `[-0:]` would keep everything when K is 1.

## Writing The Solution

Read the input, call `block`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L E (D + K + Q + N)) and the extra space is O(L (D + E K) + E N).

Common mistake: Cutting the new tail out of the new piece only. A piece of one row then loses the rows before it.

**To test a streaming block, cut the same sequence in two ways: the outputs must agree.**
