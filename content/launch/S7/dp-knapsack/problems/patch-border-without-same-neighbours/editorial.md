## Problem

**Count the ordered patch sequences of length exactly `L` with no equal neighbours.**

```text
Input   Output
2 5     1
1 2
```

The kinds must alternate. Starting with 1 gives lengths 1, 3, 4, 6 and misses 5. Starting with 2 gives 2, 3, 5, so there is one border.

## Understand The Problem

- `len[i]` is the length of kind `i`.
- The same numbers in another order are another border.
- The count is printed modulo `1000000007`.

> **Note:** What may come next depends on the last patch.

## Coming Up With The Solution

### Example 1: three kinds, one of them long

Take lengths 1, 1 and 2 with L = 2. The long patch alone is one border. The two short kinds can stand in either order, which gives two more. A short kind twice is not allowed. The answer is 3.

**Why this example?** It has both traps: order counts, and a repeat does not.

### Brute force

Grow every border one patch at a time and skip the last kind. The number of borders is exponential, so long borders cannot be listed.

### Optimal

Let `end[t][i]` count borders of length `t` whose last patch is kind `i`. Before that patch is a border of length `t - len[i]` that ends in another kind. So the value is `total[t - len[i]] - end[t - len[i]][i]`. When `t` equals `len[i]`, the patch stands alone and the value is 1. `total[t]` is the sum over all kinds. Fill lengths from small to large. That is about a million steps.

## Writing The Solution

Read the input, call `countBorders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:patch-border-without-same-neig-run]]

The time complexity is O(n · L) and the extra space is O(n · L).

Common mistake: looping over every other kind for each entry. It is correct but costs `n` times more. Also add the modulus before the remainder, because the difference can be negative.

**A rule about neighbours means the last choice goes into the state.**
