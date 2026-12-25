## Problem

**Find a far term of a linear recurrence when a few terms are overwritten by hand.**

```text
Input   Output
2 1 9   59
1 1
1 1
5 10
```

Day 5 is set to 10 and not to 5. The days after it are 13, 23, 36, 59.

## Understand The Problem

- `visits` are few, but the days between them can be about 10^18.
- A corrected code replaces only one day. The older days still count.
- `d` can be one of the first `k` days or a corrected day.

> **Note:** Between two visits nothing special happens, so only the last `k` codes have to be carried along.

## Coming Up With The Solution

### Example 1: a jump of 3 days with the rule 1 1

Here x² = x + 1. Then x³ = x² + x = 2x + 1. So the code 3 days after an old code is 1 times this code plus 2 times the next one. From 1, 1 we get day 4 = 1 + 2 = 3, and from 1, 2 we get day 5 = 1 + 4 = 5.

**Why this example?** One polynomial gave two neighbouring days. This is why the whole state costs no more than one term.

### Brute force

Going day by day needs up to 10^18 steps. Powers of the k by k matrix need 60 products of 6.4 · 10^7 steps each, still too slow.

### Optimal

Compute x^D by squaring, and after each step replace x^k by the rule. This costs O(k²) a step. The coefficients are the weights of k codes in a row. Extend the state by k - 1 codes with the rule, slide the weights over them, and get all k new codes. Overwrite the newest one with `v`, and jump to the next visit.

## Writing The Solution

Read the input, call `vatOnDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:indigo-vat-with-set-days-run]]

The time complexity is O(m · k² · log d) and the extra space is O(k²).

Common mistake: keeping only the corrected code and forgetting the k - 1 days before it.

**The remainder of x^D moves the whole state, not only one term.**
