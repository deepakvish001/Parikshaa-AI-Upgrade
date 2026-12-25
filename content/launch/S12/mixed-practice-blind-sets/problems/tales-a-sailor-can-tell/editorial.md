## Problem

**Count the different island lists, taken in day order from the log, whose neighbours are at most `d` apart.**

```text
Input     Output
4 2       8
1 3 6 4
```

The four single islands are tales. The pairs that are close enough are `(1,3)`, `(3,4)` and `(6,4)`, and the only triple is `(1,3,4)`. Adding up gives 8 lists; the program counts each of them once, even when several day choices make it.

## Understand The Problem

- A tale keeps the order of the log.
- Equal lists from different days count once.
- Only neighbours in the tale are checked, not all pairs.

> **Note:** The days you skip do not matter. Only the chosen islands are compared.

## Coming Up With The Solution

### Example 1: a log with a repeated island

Take `d = 1` and the log 3, 4, 3. After day 1 the tales ending in 3 number 1. After day 2 the tales ending in 4 are `(4)` and `(3,4)`, so 2. On day 3 the value for 3 is rebuilt as 1 plus 1 plus 2 = 4: `(3)`, `(3,3)`, `(4,3)`, `(3,4,3)`. The total is 4 plus 2 = 6.

**Why this example?** It shows why the value of an island must be replaced: `(3)` was already counted on day 1.

### Brute force

Make every choice of days, check the neighbours, and keep the island lists in a set. There are `2^n` choices.

### Optimal

Keep `ending[x]`, the number of different tales whose last island is `x`. When today is `x`, any tale ending in `x` can use today as its last day, because its earlier part only needs earlier days. So the new set is `(x)` alone, plus every earlier tale ending within `d` of `x` with `x` added. These are all different. Hence `ending[x] = 1 + sum` over the range `x − d` to `x + d`. A Fenwick tree over the sorted marks gives that sum, and the total changes by the difference.

## Writing The Solution

Read the input, call `countTales`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tales-a-sailor-can-tell-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the new number to the old one. That counts day choices instead of tales.

**For distinct subsequences, the latest occurrence replaces all earlier ones.**
