## Problem

**Count, for each requested value, the frames with that mix.**

```text
Input   Output
3 4 3   1 1 0
1 2 1
2 3 2
3 1 4
1 2 0
7 6 5
```

Rods 1-2-3 form a triangle of mix 7, and the two rods between blocks 1 and 2 form a cycle of mix 1. Each frame is a combination of these two.

## Understand The Problem

- A frame is a set of edges where every degree is even.
- Such sets are exactly the XOR combinations of the basic cycles.
- The mix of a XOR of two frames is the XOR of their mixes.

> **Note:** There can be far more frames than you could list, so the answer is taken modulo 1000000007.

## Coming Up With The Solution

### Example 1: a triangle with a spare loop

Take a triangle with mixes 2, 2, 3 and a loop with mix 3. The cycle mixes are 3 and 3, so rank is 1. Values 0 and 3 each have 2 frames.

**Why this example?** Two different cycles with the same mix show why the count is divided.

### Brute force

Try all `2^m` sets of rods. With `m = 30000` it is impossible.

### Optimal

Take a spanning forest. Each other rod closes exactly one cycle, and every frame is a unique XOR of these cycles, so there are `m - n + c` of them. A union-find that keeps the XOR from each block to its root gives a cycle mix at once: `value[u] ^ value[v] ^ w`. Put those mixes in a basis of rank `r`. The map from a choice of cycles to its mix is linear, so every reachable value has `2^(m - n + c - r)` choices and others have none.

## Writing The Solution

Read the input, call `closedFrames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closed-frames-with-glue-mix-run]]

The time complexity is O((n + m) · (α + 30) + q · 30) and the extra space is O(n).

Common mistake: using `m - n + 1` for the number of cycles, which assumes one connected piece.

**A linear map hits each value of its image equally often.**
