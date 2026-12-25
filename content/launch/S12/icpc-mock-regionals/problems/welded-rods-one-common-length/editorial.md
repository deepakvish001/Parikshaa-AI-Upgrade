## Problem

**Choose one length `L` with the smallest cost of welding plus finishing.**

```text
Input   Output
3 3     17 6
4 6 9
```

`L = 6` needs 5 mm of weld and gives 4 pieces.

## Understand The Problem

- A rod of length `a` becomes `ceil(a / L)` pieces.
- Its welded length is `ceil(a / L)·L - a`.
- A length above the longest rod is never better than the longest rod itself.

> **Note:** So the whole cost is `(L + c)·P(L) - S`, where `P(L)` is the number of pieces and `S` the total length.

## Coming Up With The Solution

### Example 1: counting pieces by multiples

Take rods 5 and 8 with `L = 3`. Longer than 0: both, 2. Longer than 3: both, 2. Longer than 6: one, 1. The sum is 5, and indeed the rods give 2 and 3 pieces.

**Why this example?** The pieces are counted without visiting any rod again.

### Brute force

Loop over every `L` and every rod: 5·10^5 times 10^5 steps.

### Optimal

Build `longer[v]`, the number of rods longer than `v`, with a suffix sum. A rod gives one piece for every multiple `0, L, 2L, …` that is smaller than its length, so `P(L) = longer[0] + longer[L] + longer[2L] + …`. This takes about `M / L` steps for one `L`, and `M ln M` for all of them together. Keep the smallest cost and change it only when strictly smaller.

## Writing The Solution

Read the input, call `bestLength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:welded-rods-one-common-length-run]]

The time complexity is O(M log M + n), M is the largest length and the extra space is O(M).

Common mistake: trying only lengths that appear as rods or their factors, or stopping when the cost first rises. The cost goes up and down many times.

**A ceiling summed over many numbers is a walk over multiples.**
