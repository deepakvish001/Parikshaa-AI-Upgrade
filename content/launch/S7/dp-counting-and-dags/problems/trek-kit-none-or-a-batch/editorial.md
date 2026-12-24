## Problem

**Count the loads of exact weight w when each kind is skipped or taken between lo and hi times.**

```text
Input   Output
2 4     2
1 2 3
2 1 2
```

Kind 1 weighs 1 and must be 0, 2 or 3 pieces. Kind 2 weighs 2 and may be 0, 1 or 2 pieces. Weight 4 is 2 plus 2, or 0 plus 4.

## Understand The Problem

- A load is just the number of pieces of each kind.
- Zero pieces is always allowed; 1 piece is not when `lo` is 2.
- Kinds with the same weight are still different kinds.

> **Note:** The rule has a hole in it: none, then nothing until `lo`. Handle "none" apart from the block.

## Coming Up With The Solution

### Example 1: one kind with a hole

Start with only the empty load. Add a kind of weight 2 with 2 to 3 pieces. Weight 0 keeps 1 load from taking none. Weights 4 and 6 get 1 load each. Weight 2 stays at 0, because one piece is not allowed.

**Why this example?** It shows both the hole below lo and the stop after hi.

### Brute force

For every kind try zero and then every allowed number of pieces. The choices multiply over 100 kinds, so it never finishes.

### Optimal

Add kinds one by one. For a kind of weight `s`, the new count at `x` is the old count at `x` plus the old counts at `x - k*s` for `k` from `lo` to `hi`. These positions are spaced `s` apart, so build `run[x] = old[x] + run[x - s]`. The block is `run[x - lo*s] - run[x - (hi+1)*s]`, where a negative index counts as 0. Each kind then costs one pass or two over the weights.

## Writing The Solution

Read the input, call `countLoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-kit-none-or-a-batch-run]]

The time complexity is O(n · w) and the extra space is O(w).

Common mistake: using `hi*s` as the far end, which drops the load with exactly `hi` pieces.

**A block of equally spaced terms is a difference of two stepped prefix sums.**
