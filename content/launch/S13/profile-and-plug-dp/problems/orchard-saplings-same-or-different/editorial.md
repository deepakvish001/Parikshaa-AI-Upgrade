## Problem

**Count the plantings with `k` kinds that follow every sign between neighbours.**

```text
Input   Output
2 3 3   24
!.
=!
.!=
```

The signs that are not `.` make no cycle here. One pit has 3 ways, the pits joined by `=` add nothing, and each of the three `!` signs multiplies by 2. So 24.

## Understand The Problem

- `=` and `!` are rules, and `.` is free.
- `k` can be larger than the number of pits, or as small as 1.
- If the signs clash, the count is `0`.

> **Note:** Take `k` modulo 10^9 + 7 first, because a product with 10^18 does not fit in 64 bits.

## Coming Up With The Solution

### Example 1: a square of four `!` signs

Let k be 3 and take 2 rows and 2 columns. The upper row has two different kinds: 3 · 2 = 6 ways. The lower left pit may repeat the kind at the top right: then the last pit has 2 ways. Or it takes the third kind: then the last pit has 1 way. In all 6 · (2 + 1) = 18.

**Why this example?** The last pit depends on whether two border pits are equal, not on their kinds.

### Brute force

Decide for each pit which earlier pits have the same kind. Already 20 pits give more than 10^13 patterns.

### Optimal

All kinds play the same role. So the border needs only labels that say which pits are equal. A new pit takes a label on the border, or a kind that is not there, in `k - d` ways. Check the left and the upper sign. Forget a pit when its lower sign is `.`, because nobody will ask for it. Rename the labels in order of first use and add up equal states.

## Writing The Solution

Read the input, call `plantingWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orchard-saplings-same-or-diffe-run]]

The time complexity is O(n · m · B · m), B ≤ 877 is the number of patterns of 7 pits and the extra space is O(B).

Common mistake: multiplying by `k - 1` for each `!`. On a cycle this is wrong.

**When colours are alike, store the pattern and not the colours.**
