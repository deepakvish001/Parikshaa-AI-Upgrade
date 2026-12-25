## Problem

**Cut the row into bags of at most `L` bundles to get the largest sum of gcd minus `C`.**

```text
Input   Output
3 3 2   13
6 4 9
```

Every pair of 6, 4, 9 has a much smaller gcd than the numbers, so each bundle gets its own bag: 4 + 2 + 7 = 13.

## Understand The Problem

- Each bag is a block of neighbours.
- Every bag pays `C`, so long bags can be better when `C` is large.
- The total can be negative because every bundle must be packed.

> **Note:** A greedy choice fails because joining two bags saves one seal but may destroy a large gcd.

## Coming Up With The Solution

### Example 1: one seal saved against a smaller gcd

Take 10, 20, 15 with `C = 6` and `L = 3`. One bag gives 5 - 6 = -1. Bags (10, 20) and (15) give 4 + 9 = 13. Three bags give 4 + 14 + 9 = 27, which wins.

**Why this example?** It shows the trade between the seal cost and the gcd.

### Brute force

For every end try all starts with a running gcd. With `L = n = 6·10^4` that is billions of steps.

### Optimal

Let `best[i]` be the answer for `i` bundles. Over all starts of the last bag, the gcd changes at most about 30 times, because each change divides it by at least 2. Keep groups of (gcd, first start, last start). A new bundle replaces each gcd by its gcd with the new number, merges equal neighbours, adds its own group and cuts starts older than `L`. Inside a group the gcd is fixed, so only the largest `best[start]` matters: a sparse table that grows with `best` answers it at once.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ballot-bags-common-divisor-sco-run]]

The time complexity is O(n · log V · log n) and the extra space is O(n log n).

Common mistake: taking `best` only at the first or last start of a group. `best` goes up and down, so a range maximum is needed.

**Few distinct gcds per end turn a quadratic DP into a fast one.**
