## Problem

**Count the different strings made of a block of `a` followed by a block of `b`.**

```text
Input   Output
aba     14
ba
```

There are 5 times 3 pairs. The telegram `aba` is made by two of them, so the answer is 14.

## Understand The Problem

- Both parts must be non-empty.
- The same telegram from different cuts counts once.
- The order is fixed: the part of `a` comes first.

> **Note:** The answer can be near 1.6·10^18, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: two tiny tapes

Take `a = ab` and `b = bc`. Blocks of `a` are `a`, `b`, `ab`. Blocks of `b` are `b`, `c`, `bc`. The 9 joins are all different except that `a` + `bc` and `ab` + `c` both give `abc`. The answer is 8.

**Why this example?** It shows one telegram with two cuts, and the cut with the longer first part is the one we keep.

### Brute force

Put every join into a set. Each tape of 50000 letters has about a billion blocks, so this is hopeless.

### Optimal

For every telegram pick the cut whose first part `x` is as long as possible. Then either the second part is a single letter `c`, or `x` followed by the first letter `c` of the second part is not a block of `a`. So for each letter `c` found on `b`: every `x` that cannot be extended by `c` pairs with every distinct block of `b` starting with `c`. Every `x` that can be extended by `c` pairs only with the single letter `c`. The number of blocks `x` with `x + c` in `a` equals the number of distinct blocks of `a` ending in `c`, minus the block `c` itself. So count distinct blocks by first letter on `a`, on reversed `a` and on `b`.

## Writing The Solution

Read the input, call `countTelegrams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-part-telegrams-from-two-ta-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: multiplying the two distinct counts. That counts one telegram once for every cut.

**To count joins without repeats, fix one split per result.**
