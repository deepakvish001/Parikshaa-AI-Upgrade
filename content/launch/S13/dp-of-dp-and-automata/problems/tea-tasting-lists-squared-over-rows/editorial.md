## Problem

**Add up the square of the number of different lists over all `k^n` rows.**

```text
Input   Output
2 2     50
```

The rows have 3, 4, 4 and 3 lists, and the squares add up to 50.

## Understand The Problem

- Equal lists from different cups count once.
- The empty list counts.
- `v` is squared for each row before adding.

> **Note:** `v` can grow like `2^n`, so it cannot be a state.

## Coming Up With The Solution

### Example 1: the row `A B A`

`f` starts at 1. `A`: `f = 2`, last of A is 1. `B`: `f = 4`, last of B is 2. `A`: `f = 2 · 4 - 1 = 7`, last of A is 4. The seven lists are empty, A, B, AB, BA, AA and ABA.

**Why this example?** The subtraction removes the lists that were counted twice.

### Brute force

`k^n` rows are too many even for 20 cups.

### Optimal

A cup `c` makes `f` into `2f - last[c]` and `last[c]` into `f`. This is linear, so the products of two such values also change linearly, and their sums over all rows can be kept instead of states. The kinds are alike, so four sums are enough: `f·f`, `f·last[c]`, `last[c]·last[c]`, and `last[c]·last[e]` for different kinds. One cup is a 4 by 4 matrix with entries in `k`. Raise it to the power `n`.

## Writing The Solution

Read the input, call `pairsOfLists`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-tasting-lists-squared-over-run]]

The time complexity is O(4^3 · log n) and the extra space is O(1).

Common mistake: leaving out the fourth sum. It changes nothing until there are 4 cups.

**For a linear inner DP keep sums of products, not vectors.**
