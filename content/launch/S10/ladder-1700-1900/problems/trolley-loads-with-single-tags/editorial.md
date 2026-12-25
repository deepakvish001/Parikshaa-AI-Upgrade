## Problem

**Split the bags into blocks of at most `K` to maximise easy bags minus `F` times the number of blocks.**

```text
Input         Output
6 3 1         3
1 2 1 3 3 2
```

Each of the blocks [1 2], [1 3], [3 2] has two different flights, so all six bags count, and `6 − 3 = 3`.

## Understand The Problem

- A bag counts only if its flight appears once in its block.
- A second bag of a flight makes the block lose the point of the first one.
- `F` can be `10^9`, so totals need 64 bits.

> **Note:** Cutting a trolley at the first repeat is not right, because a trolley that carries a repeat can still save a whole trolley cost.

## Coming Up With The Solution

### Example 1: four bags of two flights

Bags 1, 1, 2, 2 with `K = 4` and `F = 1`. One trolley gives 0 points and costs 1. The blocks [1], [1 2], [2] give 4 points and cost 3, so 1. The DP takes the last one.

**Why this example?** The score of a block can fall when it grows, so we cannot just take the longest block.

### Brute force

`dp[i] = max dp[j] + easy(j+1..i) − F` over the last `K` values of `j`, counting while `j` moves left. It costs `n · K`, up to 450 million.

### Optimal

Keep for every `j` the value `dp[j] + easy(j+1..i)`. When bag `i` of flight `c` arrives, let `p` and `pp` be the last two earlier positions of `c`, or 0. For `j` from `p` to `i−1` the block has no other bag of `c`, so add 1. For `j` from `pp` to `p−1` the block had exactly one, which is no longer easy, so subtract 1. Other blocks do not change. A segment tree with range add and range max does this, and `dp[i]` is the maximum over `j` in `[i−K, i−1]` minus `F`.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-loads-with-single-tags-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the range that loses a point.

**A new item changes block scores only on ranges bounded by its own earlier positions.**
